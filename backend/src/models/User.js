const mongoose = require("mongoose");

const EmergencyContactSchema = new mongoose.Schema(
  {
    name: { type: String },
    phone: { type: String },
    email: { type: String },
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["user", "admin", "police"], default: "user" },
    emergency_contacts: { type: [EmergencyContactSchema], default: [] },
    assigned_area: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);

