const { z } = require("zod");
const Route = require("../models/Route");

const generateSchema = z.object({
  start: z.string().min(2),
  destination: z.string().min(2),
});

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function computeSafetyScore() {
  // mock/simulated factors 0..1
  const C = Math.random();
  const L = Math.random();
  const D = Math.random();
  const T = Math.random();

  const w1 = 0.35;
  const w2 = 0.25;
  const w3 = 0.2;
  const w4 = 0.2;

  const score01 = w1 * C + w2 * L + w3 * D + w4 * T;
  return Math.round(clamp(score01 * 100, 0, 100));
}

function labelFromScore(score) {
  if (score >= 70) return { label: "Safe", color: "green" };
  if (score >= 40) return { label: "Moderate", color: "yellow" };
  return { label: "Risky", color: "red" };
}

async function generate(req, res, next) {
  try {
    const body = generateSchema.parse(req.body);
    const base = computeSafetyScore();

    const routes = [
      {
        type: "Shortest",
        etaMin: 18 + Math.floor(Math.random() * 10),
        distanceKm: 6 + Math.random() * 4,
        safety_score: clamp(base - 5, 0, 100),
      },
      {
        type: "Fastest",
        etaMin: 14 + Math.floor(Math.random() * 10),
        distanceKm: 7 + Math.random() * 5,
        safety_score: clamp(base - 10, 0, 100),
      },
      {
        type: "Safest",
        etaMin: 22 + Math.floor(Math.random() * 10),
        distanceKm: 8 + Math.random() * 6,
        safety_score: clamp(base + 10, 0, 100),
      },
    ].map((r) => ({ ...r, safety: labelFromScore(r.safety_score) }));

    const safety_score = base;
    const safety = labelFromScore(safety_score);

    const doc = await Route.create({
      user_id: req.user?.sub,
      start: body.start,
      destination: body.destination,
      routes,
      safety_score,
    });

    res.json({
      id: doc._id,
      start: doc.start,
      destination: doc.destination,
      safety_score: doc.safety_score,
      safety,
      routes,
    });
  } catch (e) {
    if (e?.name === "ZodError") {
      return res.status(400).json({ error: e.errors?.[0]?.message || "Invalid input" });
    }
    next(e);
  }
}

module.exports = { generate };

