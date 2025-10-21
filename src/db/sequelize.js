"use strict";

const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.POSTGRES_DB,
  process.env.POSTGRES_USER,
  process.env.POSTGRES_PASSWORD,
  {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT ? parseInt(process.env.POSTGRES_PORT, 10) : 5432,
    dialect: "postgres",
    logging: process.env.NODE_ENV === "production" ? false : console.log
  }
);

// Model registry
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require("../models/User")(sequelize);
db.Shelter = require("../models/Shelter")(sequelize);
db.Alert = require("../models/Alert")(sequelize);
db.EvacuationRoute = require("../models/EvacuationRoute")(sequelize);
db.Report = require("../models/Report")(sequelize);

// Associations (simplified for scaffold)
db.User.hasMany(db.Report, { foreignKey: "userId" });
db.Report.belongsTo(db.User, { foreignKey: "userId" });

module.exports = db;
