const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ProviderIdentifier = sequelize.define(
    "ProviderIdentifier",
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
    },
    otherProviderIdentifier: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherProviderIdentifierTypeCode: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherProviderIdentifierState: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherProviderIdentifierIssuer: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    },
    {
    tableName: "ProviderIdentifier",
    timestamps: false,
    }
);

module.exports = ProviderIdentifier;