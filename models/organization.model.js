const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Organization = sequelize.define(
    "Organization",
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
    organizationName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    ein: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    isOrganizationSubpart: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: 0,
    },
    parentOrganizationLbn: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    parentOrganizationTin: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherOrganizationName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherOrganizationNameTypeCode: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherLastName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherFirstName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherMiddleName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherNamePrefixText: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherNameSuffixText: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherCredentialText: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    otherLastNameTypeCode: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialLastName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialFirstName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialMiddleName: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialTitleOrPosition: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialTelephoneNumber: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialPrefixText: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialSuffixText: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    authorizedOfficialCredentialText: {
        type: DataTypes.STRING(191),
        allowNull: true,
    },
    },
    {
    tableName: "Organization",
    timestamps: false,
    }
);

module.exports = Organization;