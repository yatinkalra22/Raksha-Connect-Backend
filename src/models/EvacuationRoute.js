"use strict";

const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const EvacuationRoute = sequelize.define("EvacuationRoute", {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    incidentId: { type: DataTypes.STRING },
    startLat: { type: DataTypes.FLOAT, allowNull: false },
    startLng: { type: DataTypes.FLOAT, allowNull: false },
    endLat: { type: DataTypes.FLOAT, allowNull: false },
    endLng: { type: DataTypes.FLOAT, allowNull: false },
    geometry: { type: DataTypes.JSONB }
  });
  return EvacuationRoute;
};
