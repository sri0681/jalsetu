// models/Reminder.ts
import mongoose from "mongoose";

const ReminderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Types.ObjectId, ref: "User" },
    message: String,
    time: { type: Date, required: true },
    status: { type: String, default: "pending" }, // pending / sent
    createdAt: { type: Date, default: Date.now },
  },
  { collection: "reminders" }
);

export default (mongoose.models.Reminder as mongoose.Model<any>) ||
  mongoose.model("Reminder", ReminderSchema);
