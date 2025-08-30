const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const City = sequelize.define(
  "City",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    state_key: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "City",
    timestamps: false,
  }
);

module.exports = City;
