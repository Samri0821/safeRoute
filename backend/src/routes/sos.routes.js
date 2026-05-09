const router = require("express").Router();
const { authRequired } = require("../middleware/auth");
const { trigger } = require("../controllers/sos.controller");

router.post("/trigger", authRequired, trigger);

module.exports = router;

