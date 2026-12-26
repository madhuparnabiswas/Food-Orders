import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  city: { type: String, required: true, index: true },
  cuisine: { type: String, required: true, index: true },
  description: { type: String, default: "" },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  rating: { type: Number, required: true },
  open_hours: { type: String, required: true },
  is_open: { type: Boolean, default: true },
  price_band: { type: Number, required: true },
});

export default mongoose.model("Restaurant", restaurantSchema);