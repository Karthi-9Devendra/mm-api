const searchService = require("../services/search.service");

exports.osBulkIndex = (req, res) => {
    searchService.osBulkIndex(req, res);
};

exports.osSearch = (req, res) => {
    searchService.osSearch(req, res);
};

exports.osIndex = (req, res) => {
    searchService.osIndex(req, res);
};

exports.osGet = (req, res) => {
    searchService.osGet(req, res);
};

exports.osDelete = (req, res) => {
    searchService.osDelete(req, res);
};