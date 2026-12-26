import mongoose from "mongoose";

export const ORDER_STATUSES = [
  "PLACED",
  "ACCEPTED",
  "PREPARING",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

const statusHistoryEntrySchema = new mongoose.Schema(
  {
    status: { type: String, enum: ORDER_STATUSES, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    restaurant_id: { type: String, required: true },
    restaurant_name: { type: String, required: true },
    items: { type: Array, required: true },
    total: { type: Number, required: true },
    eta_minutes: { type: Number, required: true },
    delivery_address: { type: String, required: true },
    status: { type: String, enum: ORDER_STATUSES, default: "PLACED", index: true },
    placed_at: { type: Date, default: Date.now },
    status_history: { type: [statusHistoryEntrySchema], default: [] },
    cancelled: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);