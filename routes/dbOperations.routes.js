const express = require("express");
const router = express.Router();
const dbOperationsController = require("../controllers/dbOperations.controller");

router.get("/doctor/npi/:npi", dbOperationsController.getDoctorByNPI);
router.get(
  "/doctors/:stateKey/:cityorzip/:specialization",
  dbOperationsController.getDoctorsByLocationAndSpecialization
);
router.get("/specializations", dbOperationsController.getSpecializations);
router.get(
  "/specialization/:classification",
  dbOperationsController.getSpecializationByClassification
);
router.get("/cities/:stateKey", dbOperationsController.getCitiesByState);
router.get("/zipcodes/:stateKey", dbOperationsController.getZipCodesByState);
router.get("/states", dbOperationsController.getStates);
router.get(
  "/cities-simple/:stateKey",
  dbOperationsController.getCitiesByStateSimple
);
router.get(
  "/cities-from-table/:stateKey",
  dbOperationsController.getCitiesByStateFromCityTable
);
router.get("/search-cities", dbOperationsController.searchCities);

module.exports = router;
