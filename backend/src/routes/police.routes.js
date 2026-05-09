const router = require("express").Router();
const { authRequired } = require("../middleware/auth");
const { requireRole } = require("../middleware/requireRole");
const { listAlerts, markResponded } = require("../controllers/police.controller");

router.get("/alerts", authRequired, requireRole("police", "admin"), listAlerts);
router.put("/alert/:id", authRequired, requireRole("police", "admin"), markResponded);

module.exports = router;

