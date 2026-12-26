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

const ALLOWED_DIETS = ["veg", "jain", "eggetarian", "nonveg"];

function signToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function normalizeDiet(diet) {
  if (typeof diet !== "string") return "";
  const cleaned = diet.trim().toLowerCase();
  if (cleaned === "non-veg" || cleaned === "non_veg" || cleaned === "non veg") {
    return "nonveg";
  }
  return cleaned;
}

function normalizeAllergens(allergens) {
  if (!Array.isArray(allergens)) return null;
  const cleaned = allergens
    .filter((a) => typeof a === "string")
    .map((a) => a.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set(cleaned)];
}

function serializeUser(user) {
  return {
    id: user._id,
    email: user.email,
    name: user.name,
    city: user.city,
    address: user.address,
    diet: user.diet,
    allergens: user.allergens,
    budget: user.budget,
  };
}

// POST /api/auth/signup
router.post("/auth/signup", async (req, res) => {
  try {
    const {
      email,
      password,
      name,
      city = "Bengaluru",
      address,
      diet = "veg",
      allergens = [],
      budget = 500,
    } = req.body || {};

    const cleanEmail = normalizeEmail(email);
    if (!cleanEmail || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const cleanDiet = normalizeDiet(diet);
    if (!ALLOWED_DIETS.includes(cleanDiet)) {
      return res.status(400).json({ error: `Invalid diet. Must be one of: ${ALLOWED_DIETS.join(", ")}` });
    }

    const cleanAllergens = normalizeAllergens(allergens);
    if (cleanAllergens === null) {
      return res.status(400).json({ error: "allergens must be an array of strings" });
    }

    const cleanBudget = Number(budget);
    if (!Number.isFinite(cleanBudget) || cleanBudget < 0) {
      return res.status(400).json({ error: "budget must be a non-negative number" });
    }

    const existing = await User.findOne({ email: cleanEmail });
    if (existing) return res.status(409).json({ error: "Email already registered" });

    const cleanCity = typeof city === "string" && city.trim() ? city.trim() : "Bengaluru";
    const coords = CITY_COORDS[cleanCity] || CITY_COORDS.Bengaluru;
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email: cleanEmail,
      passwordHash,
      name: typeof name === "string" && name.trim() ? name.trim() : "Twiggy User",
      city: cleanCity,
      address: typeof address === "string" && address.trim() ? address.trim() : `City Center, ${cleanCity}`,
      lat: coords.lat,
      lng: coords.lng,
      diet: cleanDiet,
      allergens: cleanAllergens,
      budget: cleanBudget,
    });

    res.status(201).json({ token: signToken(user._id), user: serializeUser(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/auth/login
router.post("/auth/login", async (req, res) => {
  try {
    const cleanEmail = normalizeEmail(req.body?.email);
    const password = req.body?.password;
    if (!cleanEmail || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }

    const user = await User.findOne({ email: cleanEmail });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: "Invalid credentials" });
    }
    res.json({ token: signToken(user._id), user: serializeUser(user) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/auth/me
router.get("/auth/me", requireAuth, (req, res) => {
  res.json(serializeUser(req.user));
});

// PATCH /api/auth/me
router.patch("/auth/me", requireAuth, async (req, res) => {
  try {
    const { name, city, address, lat, lng, diet, allergens, budget } = req.body || {};
    const user = req.user;

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({ error: "name must be a non-empty string" });
      }
      user.name = name.trim();
    }

    if (city !== undefined) {
      if (typeof city !== "string" || !city.trim()) {
        return res.status(400).json({ error: "city must be a non-empty string" });
      }
      const cleanCity = city.trim();
      user.city = cleanCity;
      if (lat === undefined && lng === undefined && CITY_COORDS[cleanCity]) {
        user.lat = CITY_COORDS[cleanCity].lat;
        user.lng = CITY_COORDS[cleanCity].lng;
      }
    }

    if (address !== undefined) {
      if (typeof address !== "string" || !address.trim()) {
        return res.status(400).json({ error: "address must be a non-empty string" });
      }
      user.address = address.trim();
    }

    if (lat !== undefined) {
      const cleanLat = Number(lat);
      if (!Number.isFinite(cleanLat) || cleanLat < -90 || cleanLat > 90) {
        return res.status(400).json({ error: "lat must be a number between -90 and 90" });
      }
      user.lat = cleanLat;
    }

    if (lng !== undefined) {
      const cleanLng = Number(lng);
      if (!Number.isFinite(cleanLng) || cleanLng < -180 || cleanLng > 180) {
        return res.status(400).json({ error: "lng must be a number between -180 and 180" });
      }
      user.lng = cleanLng;
    }

    if (diet !== undefined) {
      const cleanDiet = normalizeDiet(diet);
      if (!ALLOWED_DIETS.includes(cleanDiet)) {
        return res.status(400).json({ error: `Invalid diet. Must be one of: ${ALLOWED_DIETS.join(", ")}` });
      }
      user.diet = cleanDiet;
    }

    if (allergens !== undefined) {
      const cleanAllergens = normalizeAllergens(allergens);
      if (cleanAllergens === null) {
        return res.status(400).json({ error: "allergens must be an array of strings" });
      }
      user.allergens = cleanAllergens;
    }

    if (budget !== undefined) {
      const cleanBudget = Number(budget);
      if (!Number.isFinite(cleanBudget) || cleanBudget < 0) {
        return res.status(400).json({ error: "budget must be a non-negative number" });
      }
      user.budget = cleanBudget;
    }

    await user.save();
    res.json(serializeUser(user));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/eval/token — Required automated test contract
router.post("/eval/token", async (req, res) => {
  try {
    const { diet = "veg", allergens = [], city = "Bengaluru", budget = 500 } = req.body || {};
    const cleanDiet = normalizeDiet(diet);
    if (!ALLOWED_DIETS.includes(cleanDiet)) {
      return res.status(400).json({ error: `Invalid diet. Must be one of: ${ALLOWED_DIETS.join(", ")}` });
    }

    const cleanAllergens = normalizeAllergens(allergens);
    if (cleanAllergens === null) {
      return res.status(400).json({ error: "allergens must be an array of strings" });
    }

    const cleanBudget = Number(budget);
    if (!Number.isFinite(cleanBudget) || cleanBudget < 0) {
      return res.status(400).json({ error: "budget must be a non-negative number" });
    }

    const cleanCity = typeof city === "string" && city.trim() ? city.trim() : "Bengaluru";
    const coords = CITY_COORDS[cleanCity] || CITY_COORDS.Bengaluru;
    const randomId = crypto.randomBytes(6).toString("hex");

    const user = await User.create({
      email: `eval_${randomId}@twiggy.test`,
      passwordHash: "eval_user_no_login",
      name: `Eval User ${randomId}`,
      city: cleanCity,
      address: `Eval Address, ${cleanCity}`,
      lat: coords.lat,
      lng: coords.lng,
      diet: cleanDiet,
      allergens: cleanAllergens,
      budget: cleanBudget,
    });

    res.json({ token: signToken(user._id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;