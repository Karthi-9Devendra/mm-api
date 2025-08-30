const redisService = require("../services/redis.service");

exports.redisGet = (req, res) => {
  redisService.redisGet(req, res);
};

exports.redisSet = (req, res) => {
  redisService.redisSet(req, res);
};