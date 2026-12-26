import express from "express";
import { requireAuth } from "../middleware/auth.js";
import * as commerce from "../services/commerceService.js";

const router = express.Router();



router.use(requireAuth);

router.get("/restaurants", async (req, res) => {
  try {
    const filters = {
      city: req.query.city,
      cuisine: req.query.cuisine,
      min_rating: req.query.min_rating,
      max_eta: req.query.max_eta,
      max_price_band: req.query.max_price_band,
      max_price: req.query.max_price,
      veg_only: commerce.parseBoolean(req.query.veg_only ?? req.query.veg),
      open_only: commerce.parseBoolean(req.query.open_only),
    };
    res.json(await commerce.searchRestaurants(req.user, filters));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/restaurants/:id/menu", async (req, res) => {
  try {
    const filters = {
      max_price: req.query.max_price,
      min_spice: req.query.min_spice,
      veg_only: commerce.parseBoolean(req.query.veg_only),
      jain_only: commerce.parseBoolean(req.query.jain_only),
    };
    res.json(await commerce.getMenu(req.user, req.params.id, filters));
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

router.get("/cart", async (req, res) => {
  res.json(await commerce.viewCart(req.user));
});

router.post("/cart/items", async (req, res) => {
  try {
    const { dish_id, quantity = 1, mode = "add" } = req.body || {};
    res.json(await commerce.addToCart(req.user, dish_id, quantity, mode));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.patch("/cart/items/:dishId", async (req, res) => {
  try {
    const { quantity } = req.body || {};
    res.json(await commerce.updateCartItem(req.user, req.params.dishId, quantity));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete("/cart/items/:dishId", async (req, res) => {
  try {
    res.json(await commerce.removeFromCart(req.user, req.params.dishId));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.delete("/cart", async (req, res) => {
  try {
    res.json(await commerce.clearCart(req.user));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/orders", async (req, res) => {
  try {
    res.json(await commerce.listOrders(req.user));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.post("/orders/preview", async (req, res) => {
  try {
    res.json(await commerce.previewOrder(req.user));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.post("/orders", async (req, res) => {
  try {
    const { confirmation_id, high_value_confirmed = false } = req.body;
    res.status(201).json(await commerce.placeOrder(req.user, confirmation_id, high_value_confirmed));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/orders/:id", async (req, res) => {
  try {
    res.json(await commerce.trackOrder(req.user, req.params.id));
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

router.post("/orders/:id/cancel", async (req, res) => {
  try {
    res.json(await commerce.cancelOrder(req.user, req.params.id));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;