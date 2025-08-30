const { Op, Sequelize } = require("sequelize");
const {
  Provider,
  User,
  Address,
  Taxonomy,
  ProviderTaxonomy,
  City,
} = require("../models");
const { getRedisValue, setRedisValue } = require("./redis.service");

// This function does not use caching as it fetches a unique record.
exports.getDoctorByNPI = async (npi) => {
  try {
    const doctor = await Provider.findOne({
      where: { npi },
      include: [
        { model: User, as: "user" },
        { model: Address, as: "addresses" },
        {
          model: ProviderTaxonomy,
          as: "providerTaxonomies",
          include: [{ model: Taxonomy, as: "taxonomy" }],
        },
      ],
    });
    return doctor;
  } catch (error) {
    console.error("Database error in getDoctorByNPI:", error);
    throw new Error("Failed to fetch doctor from database");
  }
};

exports.getDoctorsByLocationAndSpecialization = async (
  stateKey,
  cityorzip,
  specialization,
  page = 1,
  limit = 20,
  searchTerm = ""
) => {
  try {
    const cacheKey = `doctors:${stateKey}:${cityorzip}:${specialization}:${page}:${searchTerm}`;
    const cachedData = await getRedisValue(cacheKey);

    if (cachedData && cachedData.value) {
      console.log("Cache hit for doctors:", cacheKey);
      return cachedData.value;
    }

    console.log("Cache miss for doctors:", cacheKey);
    const offset = (page - 1) * limit;

    const addressWhereClause = {
      countryCode: "US",
      stateName: stateKey.toUpperCase(),
    };
    if (cityorzip) {
      if (/^\d{5}$/.test(cityorzip)) {
        addressWhereClause.postalCodeNew = cityorzip;
      } else {
        addressWhereClause.cityName = cityorzip
          .replace(/-/g, " ")
          .toUpperCase();
      }
    }

    const addresses = await Address.findAll({
      where: addressWhereClause,
      attributes: ["providerId"],
    });
    const locationProviderIds = addresses.map((a) => a.providerId);
    if (locationProviderIds.length === 0)
      return {
        doctors: [],
        pagination: {
          currentPage: page,
          totalPages: 0,
          totalItems: 0,
          itemsPerPage: limit,
        },
      };

    const taxonomies = await Taxonomy.findAll({
      where: { classification: specialization },
      attributes: ["id"],
    });
    const taxonomyIds = taxonomies.map((t) => t.id);
    if (taxonomyIds.length === 0)
      return {
        doctors: [],
        pagination: {
          currentPage: page,
          totalPages: 0,
          totalItems: 0,
          itemsPerPage: limit,
        },
      };

    const providerTaxonomies = await ProviderTaxonomy.findAll({
      where: {
        providerId: { [Op.in]: locationProviderIds },
        taxonomyId: { [Op.in]: taxonomyIds },
      },
      attributes: ["providerId"],
    });
    const finalProviderIds = [
      ...new Set(providerTaxonomies.map((pt) => pt.providerId)),
    ];
    if (finalProviderIds.length === 0)
      return {
        doctors: [],
        pagination: {
          currentPage: page,
          totalPages: 0,
          totalItems: 0,
          itemsPerPage: limit,
        },
      };

    const userWhereClause = {};
    if (searchTerm) {
      userWhereClause[Op.or] = [
        { firstName: { [Op.like]: `%${searchTerm}%` } },
        { lastName: { [Op.like]: `%${searchTerm}%` } },
      ];
    }

    const { count, rows } = await Provider.findAndCountAll({
      where: { id: { [Op.in]: finalProviderIds } },
      include: [
        { model: User, as: "user", where: userWhereClause, required: true },
      ],
      limit,
      offset,
      order: [[{ model: User, as: "user" }, "lastName", "ASC"]],
    });

    const result = {
      doctors: rows,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(count / limit),
        totalItems: count,
        itemsPerPage: limit,
      },
    };

    await setRedisValue(cacheKey, result, 3600);
    return result;
  } catch (error) {
    console.error(
      "Database error in getDoctorsByLocationAndSpecialization:",
      error
    );
    throw new Error("Failed to fetch doctors from database");
  }
};

exports.getSpecializations = async (page = 1, limit = 20, searchTerm = "") => {
  try {
    const cacheKey = `specializations:${page}:${limit}:${searchTerm}`;
    const cachedData = await getRedisValue(cacheKey);
    if (cachedData && cachedData.value) {
      console.log("Cache hit for specializations:", cacheKey);
      return cachedData.value;
    }
    console.log("Cache miss for specializations:", cacheKey);

    const numericLimit = parseInt(limit, 10) || 20;
    const numericPage = parseInt(page, 10) || 1;
    const offset = (numericPage - 1) * numericLimit;

    const whereClause = { section: "Individual" };
    if (searchTerm) {
      whereClause[Op.or] = [
        { classification: { [Op.like]: `%${searchTerm}%` } },
        { definition: { [Op.like]: `%${searchTerm}%` } },
      ];
    }

    const { count, rows } = await Taxonomy.findAndCountAll({
      attributes: ["classification", "definition"],
      where: whereClause,
      group: ["classification"],
      limit: numericLimit,
      offset: offset,
      order: [["classification", "ASC"]],
    });

    const result = {
      specializations: rows.map((r) => r.get({ plain: true })),
      pagination: {
        currentPage: numericPage,
        totalPages: Math.ceil(count.length / numericLimit),
        totalItems: count.length,
        itemsPerPage: numericLimit,
      },
    };
    await setRedisValue(cacheKey, result, 3600);
    return result;
  } catch (error) {
    console.error("Database error in getSpecializations:", error);
    throw new Error("Failed to fetch specializations from database");
  }
};

exports.getSpecializationByClassification = async (classification) => {
  try {
    const cacheKey = `specialization:${classification}`;
    const cachedData = await getRedisValue(cacheKey);
    if (cachedData && cachedData.value) {
      console.log("Cache hit for specialization:", cacheKey);
      return cachedData.value;
    }
    console.log("Cache miss for specialization:", cacheKey);

    const specialization = await Taxonomy.findOne({
      attributes: ["classification", "definition"],
      where: {
        section: "Individual",
        [Op.and]: [
          Sequelize.where(
            Sequelize.fn("LOWER", Sequelize.col("classification")),
            Sequelize.fn("LOWER", classification)
          ),
        ],
      },
    });

    await setRedisValue(cacheKey, specialization, 86400); // Cache for a day
    return specialization;
  } catch (error) {
    console.error(
      "Database error in getSpecializationByClassification:",
      error
    );
    throw new Error("Failed to fetch specialization from database");
  }
};

exports.getCitiesByState = async (
  stateKey,
  page = 1,
  limit = 100,
  searchTerm = ""
) => {
  try {
    const cacheKey = `cities:${stateKey}:${page}:${limit}:${searchTerm}`;
    const cachedData = await getRedisValue(cacheKey);
    if (cachedData && cachedData.value) {
      console.log("Cache hit for cities:", cacheKey);
      return cachedData.value;
    }
    console.log("Cache miss for cities:", cacheKey);

    const numericLimit = parseInt(limit, 10) || 100;
    const numericPage = parseInt(page, 10) || 1;
    const offset = (numericPage - 1) * numericLimit;

    const whereClause = {
      state_key: stateKey.toUpperCase(),
    };
    if (searchTerm) {
      whereClause.city[Op.like] = `%${searchTerm}%`;
    }

    const { count, rows } = await City.findAndCountAll({
      where: whereClause,
      limit: numericLimit,
      offset,
      order: [["city", "ASC"]],
    });

    const result = {
      cities: rows.map((row) => ({
        name: row.city.toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase()),
        slug: row.city.toLowerCase().replace(/\s+/g, "-"),
      })),
      pagination: {
        currentPage: numericPage,
        totalPages: totalItems > 0 ? Math.ceil(count / numericLimit) : -1,
        totalItems: totalItems > 0 ? totalItems : -1,
        itemsPerPage: numericLimit,
      },
    };

    await setRedisValue(cacheKey, result, 86400); // Cache for 24 hours
    return result;
  } catch (error) {
    console.error("Database error in getCitiesByState:", error);
    throw new Error("Failed to fetch cities from database");
  }
};

exports.getZipCodesByState = async (
  stateKey,
  page = 1,
  limit = 100,
  searchTerm = ""
) => {
  try {
    const cacheKey = `zipcodes:${stateKey}:${page}:${limit}:${searchTerm}`;
    const cachedData = await getRedisValue(cacheKey);
    if (cachedData && cachedData.value) {
      console.log("Cache hit for zip codes:", cacheKey);
      return cachedData.value;
    }
    console.log("Cache miss for zip codes:", cacheKey);

    const numericLimit = parseInt(limit, 10) || 100;
    const numericPage = parseInt(page, 10) || 1;
    const offset = (numericPage - 1) * numericLimit;

    const whereClause = {
      countryCode: "US",
      stateName: stateKey.toUpperCase(),
      postalCodeNew: { [Op.ne]: null, [Op.ne]: "" },
    };
    if (searchTerm) {
      whereClause.postalCodeNew[Op.like] = `%${searchTerm}%`;
    }

    const { count, rows } = await Address.findAndCountAll({
      attributes: [
        [
          Sequelize.fn("DISTINCT", Sequelize.col("postalCodeNew")),
          "postalCodeNew",
        ],
      ],
      where: whereClause,
      limit: numericLimit,
      offset,
      order: [["postalCodeNew", "ASC"]],
    });

    const result = {
      zipCodes: rows.map((row) => ({
        code: row.postalCodeNew,
        slug: row.postalCodeNew,
      })),
      pagination: {
        currentPage: numericPage,
        totalPages: Math.ceil(count / numericLimit),
        totalItems: count,
        itemsPerPage: numericLimit,
      },
    };
    await setRedisValue(cacheKey, result, 86400);
    return result;
  } catch (error) {
    console.error("Database error in getZipCodesByState:", error);
    throw new Error("Failed to fetch zip codes from database");
  }
};

exports.getStates = async () => {
  try {
    const cacheKey = "states";
    const cachedData = await getRedisValue(cacheKey);
    if (cachedData && cachedData.value) {
      console.log("Cache hit for states:", cacheKey);
      return cachedData.value;
    }
    console.log("Cache miss for states:", cacheKey);

    const states = [
      { name: "California", key: "CA" },
      { name: "Texas", key: "TX" },
      { name: "Florida", key: "FL" },
      { name: "New York", key: "NY" },
      { name: "Pennsylvania", key: "PA" },
      { name: "Illinois", key: "IL" },
      { name: "Ohio", key: "OH" },
      { name: "Georgia", key: "GA" },
      { name: "North Carolina", key: "NC" },
      { name: "Michigan", key: "MI" },
      { name: "New Jersey", key: "NJ" },
      { name: "Virginia", key: "VA" },
      { name: "Washington", key: "WA" },
      { name: "Arizona", key: "AZ" },
      { name: "Massachusetts", key: "MA" },
      { name: "Tennessee", key: "TN" },
      { name: "Indiana", key: "IN" },
      { name: "Missouri", key: "MO" },
      { name: "Maryland", key: "MD" },
      { name: "Colorado", key: "CO" },
      { name: "Wisconsin", key: "WI" },
      { name: "Minnesota", key: "MN" },
      { name: "South Carolina", key: "SC" },
      { name: "Alabama", key: "AL" },
      { name: "Louisiana", key: "LA" },
      { name: "Kentucky", key: "KY" },
      { name: "Oregon", key: "OR" },
      { name: "Oklahoma", key: "OK" },
      { name: "Connecticut", key: "CT" },
      { name: "Utah", key: "UT" },
      { name: "Nevada", key: "NV" },
      { name: "Iowa", key: "IA" },
      { name: "Arkansas", key: "AR" },
      { name: "Mississippi", key: "MS" },
      { name: "Kansas", key: "KS" },
      { name: "West Virginia", key: "WV" },
      { name: "Nebraska", key: "NE" },
      { name: "Idaho", key: "ID" },
      { name: "Hawaii", key: "HI" },
      { name: "New Hampshire", key: "NH" },
      { name: "Maine", key: "ME" },
      { name: "Montana", key: "MT" },
      { name: "Rhode Island", key: "RI" },
      { name: "Delaware", key: "DE" },
      { name: "South Dakota", key: "SD" },
      { name: "North Dakota", key: "ND" },
      { name: "Alaska", key: "AK" },
      { name: "Vermont", key: "VT" },
      { name: "Wyoming", key: "WY" },
      { name: "New Mexico", key: "NM" },
    ];
    await setRedisValue(cacheKey, states, 86400 * 7); // Cache for a week
    return states;
  } catch (error) {
    console.error("Error in getStates:", error);
    throw new Error("Failed to fetch states");
  }
};

exports.getCitiesByStateSimple = async (stateKey, searchTerm = "") => {
  try {
    const cacheKey = `cities_simple:${stateKey}:${searchTerm}`;
    const cachedData = await getRedisValue(cacheKey);
    if (cachedData && cachedData.value) {
      console.log("Cache hit for simple cities:", cacheKey);
      return cachedData.value;
    }
    console.log("Cache miss for simple cities:", cacheKey);

    const whereClause = {
      countryCode: "US",
      stateName: stateKey.toUpperCase(),
      cityName: { [Op.ne]: null, [Op.ne]: "" },
    };
    if (searchTerm) {
      whereClause.cityName[Op.like] = `%${searchTerm}%`;
    }

    const rows = await Address.findAll({
      attributes: [
        [Sequelize.fn("DISTINCT", Sequelize.col("cityName")), "cityName"],
      ],
      where: whereClause,
      order: [["cityName", "ASC"]],
      limit: 1000,
    });

    const result = {
      cities: rows.map((row) => ({
        name: row.cityName
          .toLowerCase()
          .replace(/\b\w/g, (l) => l.toUpperCase()),
        slug: row.cityName.toLowerCase().replace(/\s+/g, "-"),
      })),
    };

    await setRedisValue(cacheKey, result, 7200); // Cache for 2 hours
    return result;
  } catch (error) {
    console.error("Database error in getCitiesByStateSimple:", error);
    throw new Error("Failed to fetch simple cities from database");
  }
};

exports.getCitiesByStateFromCityTable = async (
  stateKey,
  page = 1,
  limit = 20,
  searchTerm = ""
) => {
  try {
    const cacheKey = `cities_city_table:${stateKey}:${page}:${limit}:${searchTerm}`;
    console.log("1. [CityTable] Checking cache for key:", cacheKey);
    const cachedData = await getRedisValue(cacheKey);
    console.log("2. [CityTable] Cache check complete.");

    if (cachedData && cachedData.value) {
      console.log("Cache hit for cities from City table:", cacheKey);
      return cachedData.value;
    }
    console.log("3. [CityTable] Cache miss. Proceeding to query database.");

    const { City } = require("../models");

    const numericLimit = parseInt(limit, 10) || 20;
    const numericPage = parseInt(page, 10) || 1;
    const offset = (numericPage - 1) * numericLimit;

    const whereClause = {
      stateName: stateKey.toUpperCase(),
    };
    if (searchTerm) {
      whereClause.cityName = { [Op.like]: `%${searchTerm}%` };
    }

    console.log(
      "4. [CityTable] Querying City table with where clause:",
      whereClause
    );
    const { count, rows } = await City.findAndCountAll({
      where: whereClause,
      limit: numericLimit,
      offset,
      order: [["cityName", "ASC"]],
    });
    console.log(
      `5. [CityTable] Found ${count} total cities, returning ${rows.length} for this page.`
    );

    const result = {
      cities: rows.map((row) => ({
        name: row.cityName
          .toLowerCase()
          .replace(/\b\w/g, (l) => l.toUpperCase()),
        slug: row.cityName.toLowerCase().replace(/\s+/g, "-"),
        recordCount: row.recordCount,
      })),
      pagination: {
        currentPage: numericPage,
        totalPages: Math.ceil(count / numericLimit),
        totalItems: count,
        itemsPerPage: numericLimit,
      },
    };

    console.log("6. [CityTable] Setting result in cache...");
    await setRedisValue(cacheKey, result, 7200);
    console.log("7. [CityTable] Cache set. Returning result.");

    return result;
  } catch (error) {
    console.error("Database error in getCitiesByStateFromCityTable:", error);
    console.log("Falling back to original getCitiesByState function");
    return exports.getCitiesByState(stateKey, page, limit, searchTerm);
  }
};

exports.searchCities = async (searchTerm = "") => {
  try {
    const cacheKey = `cities:search:${searchTerm}`;
    const cachedData = await getRedisValue(cacheKey);
    if (cachedData && cacheKey.value) {
      console.log("Cache hit for city search:", cacheKey);
      return cachedData.value;
    }
    console.log("Cache miss for city search:", cacheKey);
    const { City } = require("../models");
    const rows = await City.findAll({
      attributes: ["id", "city"],
      where: {
        [Op.or]: [
          { city: { [Op.like]: `%${searchTerm}` } },
          Sequelize.where(
            Sequelize.fn("SOUNDEX", Sequelize.col("city")),
            Sequelize.fn("SOUNDEX", searchTerm)
          ),
        ],
      },
      group: ["city"],
      limit: 100,
      order: [["city", "ASC"]],
    });

    const result = rows.map((row) => ({
      id: row.id,
      name: row.city.toLowerCase().replace(/\b\w/g, (l) => l.toUpperCase()),
      slug: row.city.toLowerCase().replace(/\s+/g, "-"),
    }));
    await setRedisValue(cacheKey, result, 86400);
    return result;
  } catch (error) {
    console.error("Database error in searchCities:", error);
    throw new Error("Failed to search for cities in database");
  }
};
