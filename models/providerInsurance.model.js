const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ProviderInsurance = sequelize.define(
    "ProviderInsurance",
    {
    providerId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    insuranceId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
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
        tableName: "ProviderInsurance",
        timestamps: false,
    }
);

module.exports = ProviderInsurance;