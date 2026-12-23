import mongoose from "mongoose";

const dishSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  restaurant_id: { type: String, required: true, index: true },
  name: { type: String, required: true },
  veg_type: { type: String, enum: ["veg", "egg", "nonveg"], required: true },
  jain_friendly: { type: Boolean, default: false },
  spice_level: { type: Number, min: 0, max: 5, required: true },
  allergens: { type: [String], default: [] },
  price: { type: Number, required: true },
  prep_minutes: { type: Number, required: true },
  rating: { type: Number, required: true },
});

export default mongoose.model("Dish", dishSchema);