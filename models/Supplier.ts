// models/Supplier.ts
import mongoose from "mongoose";

const SupplierSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: String,
    location: String,
    serviceArea: String,
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "suppliers" }
);

export default (mongoose.models.Supplier as mongoose.Model<any>) ||
  mongoose.model("Supplier", SupplierSchema);
