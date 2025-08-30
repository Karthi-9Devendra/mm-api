const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Taxonomy = sequelize.define(
    "Taxonomy",
    {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    code: {
        type: DataTypes.STRING(191),
        allowNull: false,
        unique: true,
    },
    grouping: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    classification: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    specialization: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    definition: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    displayName: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    section: {
        type: DataTypes.STRING(191),
        allowNull: true,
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
    isDoctor: {
        type: DataTypes.TINYINT,
        allowNull: true,
        defaultValue: 0,
    },
    },
    {
    tableName: "Taxonomy",
    timestamps: false,
    }
);

module.exports = Taxonomy;