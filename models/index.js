"use strict";

const fs = require("fs");
const path = require("path");
const Sequelize = require("sequelize");
const basename = path.basename(__filename);
const db = {};

const sequelize = require("../config/db");

// Read all model files from the current directory
fs.readdirSync(__dirname)
  .filter((file) => {
    return (
      file.indexOf(".") !== 0 && file !== basename && file.slice(-3) === ".js"
    );
  })
  .forEach((file) => {
    // In newer Sequelize versions, the model is returned directly
    const model = require(path.join(__dirname, file));
    db[model.name] = model;
  });

// Define all model associations in one place
const {
  Provider,
  User,
  Address,
  ProviderTaxonomy,
  Taxonomy,
  Organization,
  ProviderImage,
  ProviderIdentifier,
  ProviderInsurance,
  Insurance,
} = db;

// Provider Associations
Provider.hasOne(User, { foreignKey: "providerId", as: "user" });
Provider.hasMany(Address, { foreignKey: "providerId", as: "addresses" });
Provider.hasMany(ProviderTaxonomy, {
  foreignKey: "providerId",
  as: "providerTaxonomies",
});
Provider.hasOne(Organization, { foreignKey: "providerId", as: "organization" });
Provider.hasOne(ProviderImage, { foreignKey: "providerId", as: "image" });
Provider.hasMany(ProviderIdentifier, {
  foreignKey: "providerId",
  as: "identifiers",
});

// User Associations
User.belongsTo(Provider, { foreignKey: "providerId" });

// Address Associations
Address.belongsTo(Provider, { foreignKey: "providerId" });

// ProviderTaxonomy Associations
ProviderTaxonomy.belongsTo(Provider, {
  foreignKey: "providerId",
  as: "provider",
});
ProviderTaxonomy.belongsTo(Taxonomy, {
  foreignKey: "taxonomyId",
  as: "taxonomy",
});

// Taxonomy Associations
Taxonomy.hasMany(ProviderTaxonomy, { foreignKey: "taxonomyId" });

// Organization Associations
Organization.belongsTo(Provider, { foreignKey: "providerId" });

// ProviderImage Associations
ProviderImage.belongsTo(Provider, { foreignKey: "providerId" });

// ProviderIdentifier Associations
ProviderIdentifier.belongsTo(Provider, { foreignKey: "providerId" });

// Many-to-Many for Provider and Insurance
Provider.belongsToMany(Insurance, {
  through: ProviderInsurance,
  foreignKey: "providerId",
});
Insurance.belongsToMany(Provider, {
  through: ProviderInsurance,
  foreignKey: "insuranceId",
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
