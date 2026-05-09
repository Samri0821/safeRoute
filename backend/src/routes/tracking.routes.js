const router = require("express").Router();
const { authRequired } = require("../middleware/auth");
const { updateLocation } = require("../controllers/tracking.controller");

router.post("/update", authRequired, updateLocation);

module.exports = router;

