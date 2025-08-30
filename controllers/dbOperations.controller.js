const dbOperationsService = require("../services/dbOperations.service");

exports.getDoctorByNPI = async (req, res) => {
  try {
    const { npi } = req.params;
    const doctor = await dbOperationsService.getDoctorByNPI(npi);
    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDoctorsByLocationAndSpecialization = async (req, res) => {
  try {
    const { stateKey, cityorzip, specialization } = req.params;
    const { page, limit, searchTerm } = req.query;
    const doctors =
      await dbOperationsService.getDoctorsByLocationAndSpecialization(
        stateKey,
        cityorzip,
        specialization,
        page,
        limit,
        searchTerm
      );
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSpecializations = async (req, res) => {
  try {
    const { page, limit, searchTerm } = req.query;
    const specializations = await dbOperationsService.getSpecializations(
      page,
      limit,
      searchTerm
    );
    res.json(specializations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSpecializationByClassification = async (req, res) => {
  try {
    const { classification } = req.params;
    const specialization =
      await dbOperationsService.getSpecializationByClassification(
        classification
      );
    if (!specialization) {
      return res.status(404).json({ message: "Specialization not found" });
    }
    res.json(specialization);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCitiesByState = async (req, res) => {
  try {
    const { stateKey } = req.params;
    const { page, limit, searchTerm } = req.query;
    const cities = await dbOperationsService.getCitiesByState(
      stateKey,
      page,
      limit,
      searchTerm
    );
    res.json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getZipCodesByState = async (req, res) => {
  try {
    const { stateKey } = req.params;
    const { page, limit, searchTerm } = req.query;
    const zipCodes = await dbOperationsService.getZipCodesByState(
      stateKey,
      page,
      limit,
      searchTerm
    );
    res.json(zipCodes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getStates = async (req, res) => {
  try {
    const states = await dbOperationsService.getStates();
    res.json(states);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCitiesByStateSimple = async (req, res) => {
  try {
    const { stateKey } = req.params;
    const { searchTerm } = req.query;
    const cities = await dbOperationsService.getCitiesByStateSimple(
      stateKey,
      searchTerm
    );
    res.json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCitiesByStateFromCityTable = async (req, res) => {
  try {
    const { stateKey } = req.params;
    const { page, limit, searchTerm } = req.query;
    const cities = await dbOperationsService.getCitiesByStateFromCityTable(
      stateKey,
      page,
      limit,
      searchTerm
    );
    res.json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.searchCities = async (req, res) => {
  try {
    const { searchTerm } = req.query;
    const cities = await dbOperationsService.searchCities(searchTerm);
    res.json(cities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
