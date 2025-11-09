// models/Usage.ts
import mongoose from "mongoose";

const UsageSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Types.ObjectId, ref: "User" },
    amountLiters: Number,
    date: { type: Date, default: Date.now },
    notes: String,
  },
  { collection: "usage" }
);

export default (mongoose.models.Usage as mongoose.Model<any>) ||
  mongoose.model("Usage", UsageSchema);
