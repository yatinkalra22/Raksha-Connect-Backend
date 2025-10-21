"use strict";

const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Alert = sequelize.define("Alert", {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    type: { type: DataTypes.STRING, allowNull: false },
    message: { type: DataTypes.TEXT, allowNull: false },
    region: { type: DataTypes.STRING },
    severity: { type: DataTypes.ENUM("info", "watch", "warning", "emergency"), defaultValue: "info" },
    source: { type: DataTypes.STRING, defaultValue: "unknown" }
  });
  return Alert;
};
