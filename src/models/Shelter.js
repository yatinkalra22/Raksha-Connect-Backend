"use strict";

const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Shelter = sequelize.define("Shelter", {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING },
    city: { type: DataTypes.STRING },
    region: { type: DataTypes.STRING },
    postalCode: { type: DataTypes.STRING },
    country: { type: DataTypes.STRING, defaultValue: "US" },
    lat: { type: DataTypes.FLOAT, allowNull: false },
    lng: { type: DataTypes.FLOAT, allowNull: false },
    capacity: { type: DataTypes.INTEGER, defaultValue: 0 },
    currentOccupancy: { type: DataTypes.INTEGER, defaultValue: 0 },
    petFriendly: { type: DataTypes.BOOLEAN, defaultValue: false },
    medicalStaff: { type: DataTypes.BOOLEAN, defaultValue: false }
  });
  return Shelter;
};
