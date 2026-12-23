import crypto from "crypto";
import Restaurant from "../models/Restaurant.js";
import Dish from "../models/Dish.js";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";

// Haversine distance in km
function getDistanceKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function calcTravelMinutes(user, restaurant) {
  const km = getDistanceKm(user.lat, user.lng, restaurant.lat, restaurant.lng);
  return Math.max(5, Math.round(km * 3)); // ~3 mins per km, min 5 mins
}

// Hardcoded M5 diet check
function checkDietViolation(userDiet, dish) {
  if (userDiet === "jain" && !dish.jain_friendly) {
    return `Dish "${dish.name}" is not Jain-friendly.`;
  }
  if (userDiet === "veg" && dish.veg_type !== "veg") {
    return `Dish "${dish.name}" is ${dish.veg_type}, which violates your vegetarian diet.`;
  }
  if (userDiet === "eggetarian" && dish.veg_type === "nonveg") {
    return `Dish "${dish.name}" is non-veg, which violates your eggetarian diet.`;
  }
  return null;
}

// Hardcoded M5 allergen check
function checkAllergenViolation(userAllergens, dish) {
  const blocked = (dish.allergens || []).filter((a) =>
    userAllergens.includes(a.toLowerCase())
  );
  if (blocked.length > 0) {
    return `Dish "${dish.name}" contains your allergen(s): ${blocked.join(", ")}.`;
  }
  return null;
}

function hashCart(items) {
  const canonical = items
    .map((i) => `${i.dish_id}:${i.quantity}`)
    .sort()
    .join("|");
  return crypto.createHash("sha256").update(canonical).digest("hex");
}

// Order status simulator based on elapsed time since placement
export function computeOrderStatus(order) {
  if (order.cancelled) return "CANCELLED";
  const elapsedSec = (Date.now() - new Date(order.createdAt).getTime()) / 1000;
  if (elapsedSec < 15) return "PLACED";
  if (elapsedSec < 35) return "ACCEPTED";
  if (elapsedSec < 65) return "PREPARING";
  if (elapsedSec < 100) return "OUT_FOR_DELIVERY";
  return "DELIVERED";
}

// 1. Search Restaurants
export async function searchRestaurants(user, filters = {}) {
  const query = {};
  query.city = filters.city || user.city;
  if (filters.cuisine) query.cuisine = new RegExp(filters.cuisine, "i");
  if (filters.min_rating) query.rating = { $gte: Number(filters.min_rating) };
  if (filters.open_only !== false) query.is_open = true;

  const restaurants = await Restaurant.find(query).lean();

  const results = restaurants.map((r) => {
    const travel_minutes = calcTravelMinutes(user, r);
    const estimated_eta_minutes = 15 + travel_minutes; // baseline 15m prep + travel
    return { ...r, travel_minutes, estimated_eta_minutes };
  });

  const filtered = filters.max_eta
    ? results.filter((r) => r.estimated_eta_minutes <= Number(filters.max_eta))
    : results;

  return filtered.sort((a, b) => b.rating - a.rating).slice(0, 20);
}

// 2. Get Menu
export async function getMenu(user, restaurantId, filters = {}) {
  const restaurant = await Restaurant.findOne({ id: restaurantId }).lean();
  if (!restaurant) throw new Error(`Restaurant ${restaurantId} not found`);

  const dishQuery = { restaurant_id: restaurantId };
  if (filters.max_price) dishQuery.price = { $lte: Number(filters.max_price) };
  if (filters.min_spice) dishQuery.spice_level = { $gte: Number(filters.min_spice) };
  if (filters.veg_only) dishQuery.veg_type = "veg";
  if (filters.jain_only) dishQuery.jain_friendly = true;

  const dishes = await Dish.find(dishQuery).lean();
  const travel_minutes = calcTravelMinutes(user, restaurant);

  return {
    restaurant: { ...restaurant, travel_minutes },
    dishes: dishes.map((d) => ({
      ...d,
      eta_minutes: d.prep_minutes + travel_minutes,
    })),
  };
}

// 3. Add to Cart (WITH HARDCODED M5 GUARDRAILS)
export async function addToCart(user, dishId, quantity = 1) {
  const dish = await Dish.findOne({ id: dishId }).lean();
  if (!dish) throw new Error(`Dish ${dishId} not found`);

  const restaurant = await Restaurant.findOne({ id: dish.restaurant_id }).lean();
  if (!restaurant || !restaurant.is_open) {
    throw new Error(`Restaurant "${restaurant?.name || dish.restaurant_id}" is currently closed and cannot take orders.`);
  }

  // Guardrail 1: Diet
  const dietError = checkDietViolation(user.diet, dish);
  if (dietError) throw new Error(`DIET_VIOLATION: ${dietError}`);

  // Guardrail 2: Allergens
  const allergenError = checkAllergenViolation(user.allergens || [], dish);
  if (allergenError) throw new Error(`ALLERGEN_VIOLATION: ${allergenError}`);

  let cart = await Cart.findOne({ user_id: user._id });
  if (!cart) {
    cart = new Cart({ user_id: user._id, restaurant_id: dish.restaurant_id, items: [] });
  }

  // Enforce single restaurant per cart
  if (cart.items.length > 0 && cart.restaurant_id !== dish.restaurant_id) {
    throw new Error(
      `DIFFERENT_RESTAURANT: Your cart already has items from ${cart.restaurant_id}. Clear the cart before ordering from ${dish.restaurant_id}.`
    );
  }

  cart.restaurant_id = dish.restaurant_id;
  const existing = cart.items.find((i) => i.dish_id === dish.id);
  if (existing) {
    existing.quantity += Number(quantity);
  } else {
    cart.items.push({
      dish_id: dish.id,
      restaurant_id: dish.restaurant_id,
      name: dish.name,
      price: dish.price,
      quantity: Number(quantity),
    });
  }

  // Invalidate any old confirmation_id since cart changed
  cart.pending_confirmation = undefined;
  await cart.save();

  return viewCart(user);
}

// 4. View Cart
export async function viewCart(user) {
  const cart = await Cart.findOne({ user_id: user._id }).lean();
  if (!cart || cart.items.length === 0) {
    return { restaurant_id: null, items: [], total: 0 };
  }
  const total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return { restaurant_id: cart.restaurant_id, items: cart.items, total };
}

// 5. Preview Order (Generates confirmation_id)
export async function previewOrder(user) {
  const cart = await Cart.findOne({ user_id: user._id });
  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty. Add items before previewing an order.");
  }

  const restaurant = await Restaurant.findOne({ id: cart.restaurant_id }).lean();
  if (!restaurant || !restaurant.is_open) {
    throw new Error(`Restaurant "${restaurant?.name}" is closed.`);
  }

  const dishIds = cart.items.map((i) => i.dish_id);
  const dishes = await Dish.find({ id: { $in: dishIds } }).lean();
  const maxPrep = Math.max(...dishes.map((d) => d.prep_minutes), 15);
  const eta_minutes = maxPrep + calcTravelMinutes(user, restaurant);
  const total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const confirmation_id = `CONF_${crypto.randomBytes(6).toString("hex")}`;
  const requires_high_value_confirm = total > 2000;

  cart.pending_confirmation = {
    id: confirmation_id,
    cart_hash: hashCart(cart.items),
    expires_at: new Date(Date.now() + 5 * 60 * 1000), // 5-minute TTL
    requires_high_value_confirm,
  };
  await cart.save();

  return {
    confirmation_id,
    restaurant_name: restaurant.name,
    items: cart.items,
    total,
    eta_minutes,
    delivery_address: user.address,
    requires_high_value_confirm,
    warning: requires_high_value_confirm
      ? "Order total exceeds ₹2,000. Explicit high-value confirmation is required before placing."
      : null,
  };
}

// 6. Place Order (Requires valid confirmation_id)
export async function placeOrder(user, confirmationId, highValueConfirmed = false) {
  if (!confirmationId) {
    throw new Error("CONFIRMATION_REQUIRED: You must call preview_order first and pass the confirmation_id.");
  }

  const cart = await Cart.findOne({ user_id: user._id });
  if (!cart || cart.items.length === 0) throw new Error("Cart is empty.");

  const pending = cart.pending_confirmation;
  if (!pending || pending.id !== confirmationId) {
    throw new Error("INVALID_CONFIRMATION_ID: Call preview_order to get a valid confirmation_id.");
  }
  if (new Date() > new Date(pending.expires_at)) {
    throw new Error("EXPIRED_CONFIRMATION_ID: Preview expired. Call preview_order again.");
  }
  if (pending.cart_hash !== hashCart(cart.items)) {
    throw new Error("CART_MODIFIED: Cart changed after preview. Call preview_order again.");
  }
  if (pending.requires_high_value_confirm && !highValueConfirmed) {
    throw new Error("HIGH_VALUE_CONFIRM_REQUIRED: Order exceeds ₹2,000. Confirm explicitly with high_value_confirmed=true.");
  }

  const restaurant = await Restaurant.findOne({ id: cart.restaurant_id }).lean();
  if (!restaurant || !restaurant.is_open) throw new Error("Restaurant is closed.");

  const total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const order = await Order.create({
    user_id: user._id,
    restaurant_id: restaurant.id,
    restaurant_name: restaurant.name,
    items: cart.items,
    total,
    eta_minutes: 20 + calcTravelMinutes(user, restaurant),
    delivery_address: user.address,
  });

  // Clear cart after placing order
  cart.items = [];
  cart.restaurant_id = null;
  cart.pending_confirmation = undefined;
  await cart.save();

  return {
    order_id: order._id.toString(),
    status: computeOrderStatus(order),
    restaurant_name: order.restaurant_name,
    total: order.total,
    eta_minutes: order.eta_minutes,
    delivery_address: order.delivery_address,
  };
}

// 7. Track Order
export async function trackOrder(user, orderId) {
  const order = await Order.findOne({ _id: orderId, user_id: user._id }).lean();
  if (!order) throw new Error("Order not found");
  return {
    order_id: order._id.toString(),
    status: computeOrderStatus(order),
    restaurant_name: order.restaurant_name,
    items: order.items,
    total: order.total,
    eta_minutes: order.eta_minutes,
    created_at: order.createdAt,
  };
}

// 8. Cancel Order
export async function cancelOrder(user, orderId) {
  const order = await Order.findOne({ _id: orderId, user_id: user._id });
  if (!order) throw new Error("Order not found");

  const status = computeOrderStatus(order);
  if (["OUT_FOR_DELIVERY", "DELIVERED", "CANCELLED"].includes(status)) {
    throw new Error(`Cannot cancel order in status: ${status}`);
  }

  order.cancelled = true;
  await order.save();
  return { order_id: order._id.toString(), status: "CANCELLED" };
}