const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Address = sequelize.define(
    "Address",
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
    addressType: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    firstLineAddress: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    secondLineAddress: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    cityName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    stateName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    postalCode: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    countryCode: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    telephoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    faxNumber: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    cityNameNew: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    postalCodeNew: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    },
    {
    tableName: "Address",
    timestamps: false,
    }
);

module.exports = Address;