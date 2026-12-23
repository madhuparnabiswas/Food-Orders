import express from "express";
import { requireAuth } from "../middleware/auth.js";
import * as commerce from "../services/commerceService.js";

const router = express.Router();
router.use(requireAuth);

router.get("/restaurants", async (req, res) => {
  try {
    res.json(await commerce.searchRestaurants(req.user, req.query));
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get("/restaurants/:id/menu", async (req, res) => {
  try {
    res.json(await commerce.getMenu(req.user, req.params.id, req.query));
  } catch (e) {
    res.status(404).json({ error: e.message });
  }
});

router.get("/cart", async (req, res) => {
  res.json(await commerce.viewCart(req.user));
});

router.post("/cart/items", async (req, res) => {
  try {
    const { dish_id, quantity = 1 } = req.body;
    res.json(await commerce.addToCart(req.user, dish_id, quantity));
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