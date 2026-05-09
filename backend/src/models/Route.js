const mongoose = require("mongoose");

const RouteSchema = new mongoose.Schema(
  {
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    start: { type: String, required: true },
    destination: { type: String, required: true },
    routes: { type: Array, default: [] },
    safety_score: { type: Number, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Route", RouteSchema);

