const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const TempNpiEmails = sequelize.define(
    "TempNpiEmails",
    {
    npi: {
        type: DataTypes.STRING(20),
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },
  },
  {
        tableName: "temp_npi_emails",
        timestamps: false,
  }
);

module.exports = TempNpiEmails;