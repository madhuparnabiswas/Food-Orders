import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    restaurant_id: { type: String, required: true },
    restaurant_name: { type: String, required: true },
    items: { type: Array, required: true },
    total: { type: Number, required: true },
    eta_minutes: { type: Number, required: true },
    delivery_address: { type: String, required: true },
    cancelled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);