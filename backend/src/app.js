const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const { connectDb } = require("./db");

const authRoutes = require("./routes/auth.routes");
const routesRoutes = require("./routes/routes.routes");
const trackingRoutes = require("./routes/tracking.routes");
const sosRoutes = require("./routes/sos.routes");
const policeRoutes = require("./routes/police.routes");

const app = express();

const corsOriginsRaw = process.env.CORS_ORIGIN || "";
const corsOrigins = corsOriginsRaw
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: corsOrigins.length ? corsOrigins : true,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (req, res) =>
  res.json({ ok: true, service: "SafeRoute Emergency System API" })
);

app.use("/api/auth", authRoutes);
app.use("/api/routes", routesRoutes);
app.use("/api/location", trackingRoutes);
app.use("/api/sos", sosRoutes);
app.use("/api/police", policeRoutes);

app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  if (process.env.NODE_ENV !== "production") console.error(err);
  res.status(status).json({ error: message });
});

connectDb().catch((e) => {
  console.error("Failed to connect to MongoDB", e);
  process.exit(1);
});

module.exports = app;

