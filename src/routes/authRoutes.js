import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

// Default city centers for ETA distance calculation
const CITY_COORDS = {
  Bengaluru: { lat: 12.9716, lng: 77.5946 },
  Mumbai: { lat: 19.076, lng: 72.8777 },
  Delhi: { lat: 28.6139, lng: 77.209 },
  Hyderabad: { lat: 17.385, lng: 78.4867 },
  Pune: { lat: 18.5204, lng: 73.8567 },
  Chennai: { lat: 13.0827, lng: 80.2707 },
};

function signToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

// POST /api/auth/signup
router.post("/auth/signup", async (req, res) => {
  try {
    const { email, password, name, city = "Bengaluru", address, diet = "veg", allergens = [], budget = 500 } = req.body;
    if (!email || !password) return res.status(400).json({ error: "Email and password required" });

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ error: "Email already registered" });

    const coords = CITY_COORDS[city] || CITY_COORDS.Bengaluru;
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      passwordHash,
      name,
      city,
      address: address || `City Center, ${city}`,
      lat: coords.lat,
      lng: coords.lng,
      diet,
      allergens,
      budget,
    });

    res.status(201).json({ token: signToken(user._id), user: { id: user._id, email, name, city, diet, allergens, budget } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ token: signToken(user._id), user: { id: user._id, email: user.email, name: user.name, city: user.city, diet: user.diet, allergens: user.allergens, budget: user.budget } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/auth/me
router.get("/auth/me", requireAuth, (req, res) => {
  const { _id, email, name, city, address, diet, allergens, budget } = req.user;
  res.json({ id: _id, email, name, city, address, diet, allergens, budget });
});

// POST /api/eval/token — Required automated test contract
router.post("/eval/token", async (req, res) => {
  try {
    const { diet = "veg", allergens = [], city = "Bengaluru", budget = 500 } = req.body || {};
    const coords = CITY_COORDS[city] || CITY_COORDS.Bengaluru;
    const randomId = crypto.randomBytes(6).toString("hex");

    const user = await User.create({
      email: `eval_${randomId}@twiggy.test`,
      passwordHash: "eval_user_no_login",
      name: `Eval User ${randomId}`,
      city,
      address: `Eval Address, ${city}`,
      lat: coords.lat,
      lng: coords.lng,
      diet,
      allergens: Array.isArray(allergens) ? allergens.map((a) => a.toLowerCase()) : [],
      budget,
    });

    res.json({ token: signToken(user._id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;