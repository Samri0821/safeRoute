const mongoose = require("mongoose");

const LocationSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    timestamp: { type: Date, default: () => new Date() },
  },
  { timestamps: true }
);

LocationSchema.index({ user_id: 1, timestamp: -1 });

module.exports = mongoose.model("Location", LocationSchema);

