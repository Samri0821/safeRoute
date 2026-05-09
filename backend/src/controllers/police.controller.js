const Alert = require("../models/Alert");

async function listAlerts(req, res, next) {
  try {
    const alerts = await Alert.find()
      .sort({ createdAt: -1 })
      .limit(200)
      .populate("user_id", "name email");

    res.json({
      items: alerts.map((a) => ({
        id: a._id,
        user: a.user_id
          ? { id: a.user_id._id, name: a.user_id.name, email: a.user_id.email }
          : null,
        location: a.location,
        timestamp: a.timestamp,
        status: a.status,
      })),
    });
  } catch (e) {
    next(e);
  }
}

async function markResponded(req, res, next) {
  try {
    const { id } = req.params;
    const alert = await Alert.findByIdAndUpdate(id, { status: "Responded" }, { new: true });
    if (!alert) return res.status(404).json({ error: "Alert not found" });

    res.json({ ok: true, item: { id: alert._id, status: alert.status } });
  } catch (e) {
    next(e);
  }
}

module.exports = { listAlerts, markResponded };

