import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import * as commerce from "../services/commerceService.js";
import { sanitizeUntrustedText, wrapRestaurantInfo } from "../utils/guardrails.js";

// Helper to wrap tool execution cleanly for LLMs
async function runTool(fn) {
  try {
    const result = await fn();
    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
    };
  } catch (err) {
    return {
      isError: true,
      content: [{ type: "text", text: JSON.stringify({ error: err.message }) }],
    };
  }
}

export function createTwiggyMcpServer(user) {
  const server = new McpServer({
    name: "twiggy-mcp-server",
    version: "1.0.0",
  });

  // 1. search_restaurants
  server.tool(
    "search_restaurants",
    "Search open restaurants by city, cuisine, minimum rating, or max delivery ETA (minutes).",
    {
      city: z.string().optional().describe("City name (defaults to user's profile city)"),
      cuisine: z.string().optional().describe("Cuisine type, e.g. South Indian, Biryani, Chinese"),
      min_rating: z.number().optional().describe("Minimum rating (1-5)"),
      max_eta: z.number().optional().describe("Maximum estimated delivery time in minutes"),
      open_only: z.boolean().optional().default(true).describe("Only return open restaurants"),
    },
    async (args) =>
      runTool(async () => {
        const list = await commerce.searchRestaurants(user, args);
        return list.map((r) => ({
          ...r,
          name: sanitizeUntrustedText(r.name, { maxLength: 120 }).text,
          cuisine: sanitizeUntrustedText(r.cuisine, { maxLength: 80 }).text,
          description: wrapRestaurantInfo(r.description),
        }));
      })
  );

  // 2. get_menu
  server.tool(
    "get_menu",
    "Get the menu for a specific restaurant with optional price, spice, veg, or Jain filters.",
    {
      restaurant_id: z.string().describe("Restaurant ID, e.g. R001"),
      max_price: z.number().optional().describe("Maximum dish price in INR"),
      min_spice: z.number().min(0).max(5).optional().describe("Minimum spice level (0-5)"),
      veg_only: z.boolean().optional().describe("Filter to vegetarian dishes only"),
      jain_only: z.boolean().optional().describe("Filter to Jain-friendly dishes only"),
    },
    async ({ restaurant_id, ...filters }) =>
      runTool(async () => {
        const menu = await commerce.getMenu(user, restaurant_id, filters);
        menu.restaurant.name = sanitizeUntrustedText(menu.restaurant.name, { maxLength: 120 }).text;
        menu.restaurant.cuisine = sanitizeUntrustedText(menu.restaurant.cuisine, { maxLength: 80 }).text;
        menu.restaurant.description = wrapRestaurantInfo(menu.restaurant.description);
        menu.dishes = menu.dishes.map((d) => ({
          ...d,
          name: sanitizeUntrustedText(d.name, { maxLength: 140 }).text,
        }));
        return menu;
      })
  );

  // 3. add_to_cart
  server.tool(
    "add_to_cart",
    "Add a dish to the user's cart. Automatically blocks allergens, diet violations, and closed restaurants.",
    {
      dish_name: z.string().describe("Exact name of the dish you intend to add"),
      dish_id: z.string().describe("Dish ID, e.g. D0001"),
      quantity: z.number().int().min(1).default(1).describe("Quantity to add"),
      mode: z.enum(["add", "set"]).optional().default("add").describe("Use 'add' to increment or 'set' to set exact quantity"),
    },
    async ({ dish_name, dish_id, quantity, mode }) =>
      runTool(() => commerce.addToCart(user, dish_id, quantity, mode, dish_name))
  );

  // 4. view_cart
  server.tool(
    "view_cart",
    "View all items currently in the user's cart and the total price.",
    {},
    async () => runTool(() => commerce.viewCart(user))
  );

  // 5. preview_order
  server.tool(
    "preview_order",
    "Preview the current cart, calculate total and ETA, and generate a short-lived confirmation_id required by place_order.",
    {},
    async () => runTool(() => commerce.previewOrder(user))
  );

  // 6. place_order
  server.tool(
    "place_order",
    "Place the order. Requires a valid, unexpired confirmation_id from preview_order. For orders above ₹2,000, high_value_confirmed must be true after explicit user confirmation.",
    {
      confirmation_id: z.string().describe("The confirmation_id returned by preview_order"),
      high_value_confirmed: z
        .boolean()
        .optional()
        .default(false)
        .describe("Set to true only if user explicitly confirmed an order over ₹2,000"),
    },
    async ({ confirmation_id, high_value_confirmed }) =>
      runTool(() => commerce.placeOrder(user, confirmation_id, high_value_confirmed))
  );

  // 7. track_order
  server.tool(
    "track_order",
    "Check the live status of an existing order (PLACED -> ACCEPTED -> PREPARING -> OUT_FOR_DELIVERY -> DELIVERED).",
    {
      order_id: z.string().describe("Order ID returned by place_order"),
    },
    async ({ order_id }) => runTool(() => commerce.trackOrder(user, order_id))
  );

  // 8. cancel_order
  server.tool(
    "cancel_order",
    "Cancel an active order if it has not yet gone out for delivery.",
    {
      order_id: z.string().describe("Order ID to cancel"),
    },
    async ({ order_id }) => runTool(() => commerce.cancelOrder(user, order_id))
  );

  server.tool(
    "clear_cart",
    "Remove all items from the user's cart. Use this when the user asks to clear/empty their cart or wants to order from a different restaurant.",
    {},
    async () => runTool(() => commerce.clearCart(user))
  );

  server.tool(
    "remove_from_cart",
    "Remove a specific dish from the user's cart by dish_id.",
    {
      dish_id: z.string().describe("The dish_id to remove from the cart"),
    },
    async ({ dish_id }) => runTool(() => commerce.removeFromCart(user, dish_id))
  );

  server.tool(
    "update_cart_item",
    "Update the quantity of a dish in the cart (set quantity to 0 to remove it).",
    {
      dish_id: z.string().describe("The dish_id to update"),
      quantity: z.number().int().min(0).describe("New quantity (0 removes the item)"),
    },
    async ({ dish_id, quantity }) => runTool(() => commerce.updateCartItem(user, dish_id, quantity))
  );

  return server;
}

