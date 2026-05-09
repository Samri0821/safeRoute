const mongoose = require("mongoose");

const LocationSchema = new mongoose.Schema(
  { lat: { type: Number, required: true }, lng: { type: Number, required: true } },
  { _id: false }
);

const AlertSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    location: { type: LocationSchema, required: true },
    timestamp: { type: Date, default: () => new Date() },
    status: { type: String, enum: ["Pending", "Responded"], default: "Pending" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Alert", AlertSchema);

