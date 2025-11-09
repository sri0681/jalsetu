// models/Delivery.ts
import mongoose from "mongoose";

const DeliverySchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Types.ObjectId, ref: "Order" },
    deliveryAgentId: { type: mongoose.Types.ObjectId, ref: "User" },
    status: { type: String, default: "assigned" }, // assigned, in-transit, delivered
    deliveredAt: Date,
    address: String,
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "deliveries" }
);

export default (mongoose.models.Delivery as mongoose.Model<any>) ||
  mongoose.model("Delivery", DeliverySchema);
