const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Provider = sequelize.define(
    "Provider",
    {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    npi: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
    },
    entityTypeCode: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    replacementNpi: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    enumerationDate: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    lastUpdateDate: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    npiDeactivationReasonCode: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    npiDeactivationDate: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    npiReactivationDate: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    certificationDate: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    businessEmail: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    },
    {
    tableName: "Provider",
    timestamps: false,
    }
);

module.exports = Provider;