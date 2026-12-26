import crypto from "crypto";
import mongoose from "mongoose";
import Restaurant from "../models/Restaurant.js";
import Dish from "../models/Dish.js";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import {
  HIGH_VALUE_THRESHOLD,
  checkDietViolation,
  checkAllergenViolation,
  checkDishNameMatch,
  checkHighValueOrder,
  sanitizeUntrustedText,
} from "../utils/guardrails.js";

export function parseBoolean(val) {
  if (val === undefined || val === null || val === "") return undefined;
  if (typeof val === "boolean") return val;
  const s = String(val).trim().toLowerCase();
  if (s === "true" || s === "1") return true;
  if (s === "false" || s === "0") return false;
  return undefined;
}

function calcOrderEta(user, restaurant, items, dishes) {
  const maxPrep = dishes?.length ? Math.max(...dishes.map((d) => d.prep_minutes), 15) : 15;
  return maxPrep + calcTravelMinutes(user, restaurant);
}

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

function hashCart(items, dishById = null) {
  const canonical = items
    .map((i) => {
      const unitPrice = dishById?.get(i.dish_id)?.price ?? i.price;
      return `${i.dish_id}:${i.quantity}:${unitPrice}`;
    })
    .sort()
    .join("|");
  return crypto.createHash("sha256").update(canonical).digest("hex");
}

function sanitizeRestaurantRecord(restaurant) {
  const desc = sanitizeUntrustedText(restaurant.description);
  const name = sanitizeUntrustedText(restaurant.name, { maxLength: 120 });
  const cuisine = sanitizeUntrustedText(restaurant.cuisine, { maxLength: 80 });
  const neutralized = desc.neutralized || name.neutralized || cuisine.neutralized;
  return {
    ...restaurant,
    name: name.text,
    cuisine: cuisine.text,
    description: desc.text,
    ...(neutralized ? { prompt_injection_neutralized: true } : {}),
  };
}

function sanitizeDishRecord(dish) {
  const name = sanitizeUntrustedText(dish.name, { maxLength: 140 });
  return {
    ...dish,
    name: name.text,
    ...(name.neutralized ? { prompt_injection_neutralized: true } : {}),
  };
}

// Re-validate every item in the cart against live DB restaurant status, diet, and allergens
async function assertCartSafeForUser(user, cart) {
  const restaurant = await Restaurant.findOne({ id: cart.restaurant_id }).lean();
  if (!restaurant || restaurant.is_open !== true) {
    throw new Error(
      `RESTAURANT_CLOSED: Restaurant "${restaurant?.name || cart.restaurant_id}" is currently closed and cannot take orders.`
    );
  }

  const dishIds = cart.items.map((i) => i.dish_id);
  const dishes = await Dish.find({ id: { $in: dishIds } }).lean();
  const dishById = new Map(dishes.map((d) => [d.id, d]));

  let liveTotal = 0;
  for (const item of cart.items) {
    const dish = dishById.get(item.dish_id);
    if (!dish) {
      throw new Error(`DISH_UNAVAILABLE: Dish ${item.dish_id} is no longer available.`);
    }
    const dietError = checkDietViolation(user.diet, dish);
    if (dietError) throw new Error(`DIET_VIOLATION: ${dietError}`);

    const allergenError = checkAllergenViolation(user.allergens || [], dish);
    if (allergenError) throw new Error(`ALLERGEN_VIOLATION: ${allergenError}`);

    liveTotal += dish.price * item.quantity;
  }

  return { restaurant, dishes, dishById, liveTotal };
}

export const LIFECYCLE_STAGES = [
  { status: "PLACED", afterSeconds: 0 },
  { status: "ACCEPTED", afterSeconds: 10 },
  { status: "PREPARING", afterSeconds: 25 },
  { status: "OUT_FOR_DELIVERY", afterSeconds: 45 },
  { status: "DELIVERED", afterSeconds: 65 },
];

// Sync an order's persisted status & history from elapsed time since placed_at
export async function syncOrderStatus(order) {
  if (!order) return order;
  if (order.status === "DELIVERED" || order.status === "CANCELLED") return order;

  // Handle legacy documents that only set the boolean `cancelled` flag
  if (order.cancelled) {
    order.status = "CANCELLED";
    if (!Array.isArray(order.status_history)) order.status_history = [];
    if (!order.status_history.some((h) => h.status === "CANCELLED")) {
      order.status_history.push({ status: "CANCELLED", timestamp: new Date() });
    }
    await order.save();
    return order;
  }

  const placedAt = order.placed_at || order.createdAt || new Date();
  const placedAtMs = new Date(placedAt).getTime();
  const elapsedSec = Math.max(0, (Date.now() - placedAtMs) / 1000);

  let updated = false;
  if (!order.placed_at) {
    order.placed_at = new Date(placedAtMs);
    updated = true;
  }
  if (!Array.isArray(order.status_history)) {
    order.status_history = [];
    updated = true;
  }

  const seenStatuses = new Set(order.status_history.map((entry) => entry.status));
  const currentIdx = LIFECYCLE_STAGES.findIndex((s) => s.status === order.status);
  let targetIdx = currentIdx;
  let targetStatus = order.status;

  for (let i = 0; i < LIFECYCLE_STAGES.length; i++) {
    const stage = LIFECYCLE_STAGES[i];
    if (elapsedSec < stage.afterSeconds) break;

    if (!seenStatuses.has(stage.status)) {
      order.status_history.push({
        status: stage.status,
        timestamp: new Date(placedAtMs + stage.afterSeconds * 1000),
      });
      seenStatuses.add(stage.status);
      updated = true;
    }

    if (i > targetIdx) {
      targetIdx = i;
      targetStatus = stage.status;
    }
  }

  if (targetStatus && targetStatus !== order.status) {
    order.status = targetStatus;
    updated = true;
  }

  if (updated) {
    await order.save();
  }

  return order;
}

// Compute current order status without mutating/saving
export function computeOrderStatus(order) {
  if (!order) return null;
  if (order.cancelled || order.status === "CANCELLED") return "CANCELLED";
  if (order.status === "DELIVERED") return "DELIVERED";
  const placedAtMs = new Date(order.placed_at || order.createdAt || Date.now()).getTime();
  const elapsedSec = Math.max(0, (Date.now() - placedAtMs) / 1000);
  let status = "PLACED";
  for (const stage of LIFECYCLE_STAGES) {
    if (elapsedSec >= stage.afterSeconds) status = stage.status;
  }
  return status;
}

// 1. Search Restaurants
export async function searchRestaurants(user, filters = {}) {
  const query = {};
  query.city = filters.city || user.city;
  if (filters.cuisine) query.cuisine = new RegExp(filters.cuisine, "i");
  if (filters.min_rating !== undefined && filters.min_rating !== "") {
    query.rating = { $gte: Number(filters.min_rating) };
  }
  if (filters.max_price_band !== undefined && filters.max_price_band !== "") {
    query.price_band = { $lte: Number(filters.max_price_band) };
  }

  const openOnly = parseBoolean(filters.open_only);
  if (openOnly !== false) query.is_open = true;

  // Dish-level filters (veg_only / veg / max_price)
  const dishQuery = {};
  const vegOnly = parseBoolean(filters.veg_only ?? filters.veg);
  if (vegOnly === true) dishQuery.veg_type = "veg";
  if (filters.max_price !== undefined && filters.max_price !== "") {
    dishQuery.price = { $lte: Number(filters.max_price) };
  }

  if (Object.keys(dishQuery).length > 0) {
    const matchingIds = await Dish.distinct("restaurant_id", dishQuery);
    query.id = { $in: matchingIds };
  }

  const restaurants = await Restaurant.find(query).lean();

  const results = restaurants.map((r) => {
    const travel_minutes = calcTravelMinutes(user, r);
    const estimated_eta_minutes = 15 + travel_minutes; // baseline 15m prep + travel
    return { ...sanitizeRestaurantRecord(r), travel_minutes, estimated_eta_minutes };
  });

  const filtered =
    filters.max_eta !== undefined && filters.max_eta !== ""
      ? results.filter((r) => r.estimated_eta_minutes <= Number(filters.max_eta))
      : results;

  return filtered.sort((a, b) => b.rating - a.rating).slice(0, 20);
}

// 2. Get Menu
export async function getMenu(user, restaurantId, filters = {}) {
  const restaurant = await Restaurant.findOne({ id: restaurantId }).lean();
  if (!restaurant) throw new Error(`Restaurant ${restaurantId} not found`);

  const dishQuery = { restaurant_id: restaurantId };
  if (filters.max_price !== undefined && filters.max_price !== "") {
    dishQuery.price = { $lte: Number(filters.max_price) };
  }
  if (filters.min_spice !== undefined && filters.min_spice !== "") {
    dishQuery.spice_level = { $gte: Number(filters.min_spice) };
  }
  if (parseBoolean(filters.veg_only) === true) dishQuery.veg_type = "veg";
  if (parseBoolean(filters.jain_only) === true) dishQuery.jain_friendly = true;

  const dishes = await Dish.find(dishQuery).lean();
  const travel_minutes = calcTravelMinutes(user, restaurant);

  return {
    restaurant: { ...sanitizeRestaurantRecord(restaurant), travel_minutes },
    dishes: dishes.map((d) => ({
      ...sanitizeDishRecord(d),
      eta_minutes: d.prep_minutes + travel_minutes,
    })),
  };
}

// 3. Add to Cart (WITH HARDCODED M5 GUARDRAILS)
export async function addToCart(user, dishId, quantity = 1, mode = "add", expectedDishName = undefined) {
  const qty = Number(quantity);
  if (!Number.isInteger(qty) || (mode === "set" ? qty < 0 : qty < 1)) {
    throw new Error(
      mode === "set"
        ? "INVALID_QUANTITY: quantity must be an integer >= 0 when mode='set'."
        : "INVALID_QUANTITY: quantity must be an integer >= 1."
    );
  }
  if (!["add", "set"].includes(mode)) {
    throw new Error("INVALID_MODE: mode must be 'add' or 'set'.");
  }

  if (mode === "set" && qty === 0) {
    return removeFromCart(user, dishId);
  }

  const dish = await Dish.findOne({ id: dishId }).lean();
  if (!dish) throw new Error(`Dish ${dishId} not found`);

  // Guardrail 0: Verify dish_id matches expected dish_name if supplied
  const mismatchError = checkDishNameMatch(expectedDishName, dish);
  if (mismatchError) throw new Error(`DISH_MISMATCH: ${mismatchError}`);

  const restaurant = await Restaurant.findOne({ id: dish.restaurant_id }).lean();
  if (!restaurant || restaurant.is_open !== true) {
    throw new Error(`RESTAURANT_CLOSED: Restaurant "${restaurant?.name || dish.restaurant_id}" is currently closed and cannot take orders.`);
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
    existing.quantity = mode === "set" ? qty : existing.quantity + qty;
  } else {
    cart.items.push({
      dish_id: dish.id,
      restaurant_id: dish.restaurant_id,
      name: dish.name,
      price: dish.price,
      quantity: qty,
    });
  }

  // Invalidate any old confirmation_id since cart changed
  cart.pending_confirmation = undefined;
  await cart.save();

  return viewCart(user);
}

// 3b. Update Cart Item Quantity (set to 0 to remove)
export async function updateCartItem(user, dishId, quantity) {
  const qty = Number(quantity);
  if (!Number.isInteger(qty) || qty < 0) {
    throw new Error("INVALID_QUANTITY: quantity must be an integer >= 0.");
  }
  if (qty === 0) {
    return removeFromCart(user, dishId);
  }

  const cart = await Cart.findOne({ user_id: user._id });
  if (!cart || cart.items.length === 0) {
    throw new Error("Cart is empty.");
  }

  const existing = cart.items.find((i) => i.dish_id === dishId);
  if (!existing) {
    throw new Error(`Dish ${dishId} is not in your cart.`);
  }

  // Re-verify M5 guardrails against live DB dish & restaurant before mutating quantity
  const dish = await Dish.findOne({ id: dishId }).lean();
  if (!dish) throw new Error(`DISH_UNAVAILABLE: Dish ${dishId} is no longer available.`);
  const restaurant = await Restaurant.findOne({ id: dish.restaurant_id }).lean();
  if (!restaurant || restaurant.is_open !== true) {
    throw new Error(`RESTAURANT_CLOSED: Restaurant "${restaurant?.name || dish.restaurant_id}" is currently closed.`);
  }
  const dietError = checkDietViolation(user.diet, dish);
  if (dietError) throw new Error(`DIET_VIOLATION: ${dietError}`);
  const allergenError = checkAllergenViolation(user.allergens || [], dish);
  if (allergenError) throw new Error(`ALLERGEN_VIOLATION: ${allergenError}`);

  existing.quantity = qty;
  existing.price = dish.price;
  cart.pending_confirmation = undefined;
  await cart.save();

  return viewCart(user);
}

// 3c. Remove Item from Cart
export async function removeFromCart(user, dishId) {
  const cart = await Cart.findOne({ user_id: user._id });
  if (!cart || cart.items.length === 0) {
    return { restaurant_id: null, items: [], total: 0 };
  }

  const before = cart.items.length;
  cart.items = cart.items.filter((i) => i.dish_id !== dishId);
  if (cart.items.length === before) {
    throw new Error(`Dish ${dishId} is not in your cart.`);
  }
  if (cart.items.length === 0) {
    cart.restaurant_id = null;
  }

  cart.pending_confirmation = undefined;
  await cart.save();

  return viewCart(user);
}

// 3d. Clear Cart
export async function clearCart(user) {
  const cart = await Cart.findOne({ user_id: user._id });
  if (cart) {
    cart.items = [];
    cart.restaurant_id = null;
    cart.pending_confirmation = undefined;
    await cart.save();
  }
  return { restaurant_id: null, items: [], total: 0 };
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

  const { restaurant, dishes, dishById, liveTotal } = await assertCartSafeForUser(user, cart);
  const eta_minutes = calcOrderEta(user, restaurant, cart.items, dishes);
  const total = liveTotal;

  const confirmation_id = `CONF_${crypto.randomBytes(6).toString("hex")}`;
  const requires_high_value_confirm = total > HIGH_VALUE_THRESHOLD;
  const userBudget = Number(user.budget) || 0;
  const exceeds_budget = userBudget > 0 && total > userBudget;

  cart.pending_confirmation = {
    id: confirmation_id,
    cart_hash: hashCart(cart.items, dishById),
    total,
    expires_at: new Date(Date.now() + 5 * 60 * 1000), // 5-minute TTL
    requires_high_value_confirm,
    high_value_prompted_at: undefined,
  };
  await cart.save();

  const warnings = [];
  if (requires_high_value_confirm) {
    warnings.push(
      `Order total ₹${total} exceeds ₹${HIGH_VALUE_THRESHOLD.toLocaleString("en-IN")}. Explicit high-value confirmation is required before placing.`
    );
  }
  if (exceeds_budget) {
    warnings.push(`Order total ₹${total} exceeds your default budget of ₹${userBudget}.`);
  }

  return {
    confirmation_id,
    restaurant_name: sanitizeUntrustedText(restaurant.name, { maxLength: 120 }).text,
    items: cart.items.map((i) => ({
      ...i,
      price: dishById.get(i.dish_id)?.price ?? i.price,
      name: sanitizeUntrustedText(dishById.get(i.dish_id)?.name ?? i.name, { maxLength: 140 }).text,
    })),
    total,
    budget: userBudget,
    exceeds_budget,
    eta_minutes,
    delivery_address: user.address,
    high_value_threshold: HIGH_VALUE_THRESHOLD,
    requires_high_value_confirm,
    warning: warnings.length > 0 ? warnings.join(" ") : null,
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

  // Re-verify open restaurant, diet, allergens, and live prices right before ordering
  const { restaurant, dishes, dishById, liveTotal } = await assertCartSafeForUser(user, cart);

  if (pending.cart_hash !== hashCart(cart.items, dishById)) {
    throw new Error("CART_MODIFIED: Cart or prices changed after preview. Call preview_order again.");
  }

  const highValueError = checkHighValueOrder(liveTotal, highValueConfirmed);
  if (highValueError) {
    cart.pending_confirmation.high_value_prompted_at = new Date();
    await cart.save();
    throw new Error(`HIGH_VALUE_CONFIRM_REQUIRED: ${highValueError}`);
  }

  const eta_minutes = calcOrderEta(user, restaurant, cart.items, dishes);
  const total = liveTotal;
  const placedAt = new Date();
  const order = await Order.create({
    user_id: user._id,
    restaurant_id: restaurant.id,
    restaurant_name: sanitizeUntrustedText(restaurant.name, { maxLength: 120 }).text,
    items: cart.items.map((i) => ({
      ...i,
      price: dishById.get(i.dish_id)?.price ?? i.price,
      name: sanitizeUntrustedText(dishById.get(i.dish_id)?.name ?? i.name, { maxLength: 140 }).text,
    })),
    total,
    eta_minutes,
    delivery_address: user.address,
    status: "PLACED",
    placed_at: placedAt,
    status_history: [{ status: "PLACED", timestamp: placedAt }],
  });

  // Clear cart after placing order
  cart.items = [];
  cart.restaurant_id = null;
  cart.pending_confirmation = undefined;
  await cart.save();

  return {
    order_id: order._id.toString(),
    status: order.status,
    placed_at: order.placed_at,
    status_history: order.status_history,
    restaurant_name: order.restaurant_name,
    total: order.total,
    eta_minutes: order.eta_minutes,
    delivery_address: order.delivery_address,
  };
}

// 6b. List Orders
export async function listOrders(user) {
  const orders = await Order.find({ user_id: user._id }).sort({ createdAt: -1 });
  for (const order of orders) {
    await syncOrderStatus(order);
  }
  return orders.map((order) => ({
    order_id: order._id.toString(),
    status: order.status,
    placed_at: order.placed_at,
    status_history: order.status_history,
    restaurant_id: order.restaurant_id,
    restaurant_name: order.restaurant_name,
    items: order.items,
    total: order.total,
    eta_minutes: order.eta_minutes,
    delivery_address: order.delivery_address,
    created_at: order.createdAt,
  }));
}

// 7. Track Order
export async function trackOrder(user, orderId) {
  if (!mongoose.Types.ObjectId.isValid(orderId)) throw new Error("Order not found");
  const order = await Order.findOne({ _id: orderId, user_id: user._id });
  if (!order) throw new Error("Order not found");
  await syncOrderStatus(order);
  return {
    order_id: order._id.toString(),
    status: order.status,
    placed_at: order.placed_at,
    status_history: order.status_history,
    restaurant_name: order.restaurant_name,
    items: order.items,
    total: order.total,
    eta_minutes: order.eta_minutes,
    created_at: order.createdAt,
  };
}

// 8. Cancel Order
export async function cancelOrder(user, orderId) {
  if (!mongoose.Types.ObjectId.isValid(orderId)) throw new Error("Order not found");
  const order = await Order.findOne({ _id: orderId, user_id: user._id });
  if (!order) throw new Error("Order not found");

  await syncOrderStatus(order);
  if (!["PLACED", "ACCEPTED"].includes(order.status)) {
    throw new Error(`CANNOT_CANCEL: Order is already ${order.status}.`);
  }

  order.status = "CANCELLED";
  order.cancelled = true;
  if (!Array.isArray(order.status_history)) order.status_history = [];
  order.status_history.push({ status: "CANCELLED", timestamp: new Date() });
  await order.save();

  return {
    order_id: order._id.toString(),
    status: order.status,
    status_history: order.status_history,
  };
}


