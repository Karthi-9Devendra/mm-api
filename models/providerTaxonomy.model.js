const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ProviderTaxonomy = sequelize.define(
    "ProviderTaxonomy",
    {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    providerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: 'composite_key',
    },
    taxonomyId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: 'composite_key',
    },
    providerLicenseNumber: {
        type: DataTypes.STRING(191),
        allowNull: true,
        unique: 'composite_key',
    },
    providerLicenseNumberStateCode: {
        type: DataTypes.STRING(191),
        allowNull: true,
        unique: 'composite_key',
    },
    healthcareProviderPrimaryTaxonomySwitch: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: 0,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    },
    {
    tableName: "ProviderTaxonomy",
    timestamps: false,
    }
);

module.exports = ProviderTaxonomy;