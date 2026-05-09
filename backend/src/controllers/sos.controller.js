const { z } = require("zod");
const Alert = require("../models/Alert");
const User = require("../models/User");

const triggerSchema = z.object({
  location: z.object({
    lat: z.number().finite(),
    lng: z.number().finite(),
  }),
});

async function trigger(req, res, next) {
  try {
    const body = triggerSchema.parse(req.body);

    const alert = await Alert.create({
      user_id: req.user.sub,
      location: body.location,
      timestamp: new Date(),
      status: "Pending",
    });

    const user = await User.findById(req.user.sub).select("emergency_contacts name email");

    // Contact notifications are mocked for now (frontend will show a toast).
    res.status(201).json({
      ok: true,
      alert: {
        id: alert._id,
        user_id: alert.user_id,
        location: alert.location,
        timestamp: alert.timestamp,
        status: alert.status,
      },
      notified_contacts: user?.emergency_contacts || [],
    });
  } catch (e) {
    if (e?.name === "ZodError") {
      return res.status(400).json({ error: e.errors?.[0]?.message || "Invalid input" });
    }
    next(e);
  }
}

module.exports = { trigger };

