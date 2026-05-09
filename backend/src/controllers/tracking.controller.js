const { z } = require("zod");
const Location = require("../models/Location");

const updateSchema = z.object({
  lat: z.number().finite(),
  lng: z.number().finite(),
});

async function updateLocation(req, res, next) {
  try {
    const body = updateSchema.parse(req.body);
    const doc = await Location.create({
      user_id: req.user.sub,
      lat: body.lat,
      lng: body.lng,
      timestamp: new Date(),
    });
    res.json({ ok: true, id: doc._id });
  } catch (e) {
    if (e?.name === "ZodError") {
      return res.status(400).json({ error: e.errors?.[0]?.message || "Invalid input" });
    }
    next(e);
  }
}

module.exports = { updateLocation };

