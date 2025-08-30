const express = require("express");
const { redisGet, redisSet } = require("../controllers/redis.controller");
const router = express.Router();

router.get("/:key",redisGet);
router.post("/:key", redisSet);

module.exports = router;