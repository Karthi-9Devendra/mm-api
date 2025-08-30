const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = sequelize.define(
    "User",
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
    lastName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    firstName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    middleName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    namePrefix: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    nameSuffix: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    credential: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherCredential: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    genderCode: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    isSoleProprietor: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: 0,
    },
    },
    {
    tableName: "User",
    timestamps: false,
    }
);

module.exports = User;