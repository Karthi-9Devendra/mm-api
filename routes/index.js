const express = require("express");
const router = express.Router();

const redisRoutes = require("./redis.routes");
const searchRoutes = require("./search.routes");
const dbOperations = require("./dbOperations.routes");

router.use("/redis", redisRoutes);
router.use("/search", searchRoutes);
router.use("/db", dbOperations);

module.exports = router;
