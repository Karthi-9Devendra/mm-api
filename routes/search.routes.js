const express = require("express");
const router = express.Router();
const { osBulkIndex, osSearch, osIndex, osGet, osDelete } = require("../controllers/search.controller");

router.post("/bulkIndex", osBulkIndex);
router.post("/os-search", osSearch);
router.post("/index", osIndex);
router.post("/get", osGet);
router.post("/delete", osDelete);

module.exports = router; 