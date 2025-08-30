const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Insurance = sequelize.define(
    "Insurance",
    {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING(191),
        allowNull: false,
        unique: true,
    },
    },
    {
    tableName: "Insurance",
    timestamps: false,
    }
);

module.exports = Insurance;