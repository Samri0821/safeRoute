const router = require("express").Router();
const { authRequired } = require("../middleware/auth");
const { generate } = require("../controllers/routes.controller");

router.post("/generate", authRequired, generate);

module.exports = router;

