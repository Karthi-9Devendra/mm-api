const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ProviderImage = sequelize.define(
    "ProviderImage",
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
        unique: true,
    },
    imageUrl: {
        type: DataTypes.STRING(191),
        allowNull: false,
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    },
    },
    {
    tableName: "ProviderImage",
    timestamps: false,
    }
);

module.exports = ProviderImage;