"use strict";

const { Shelter } = require("../db/sequelize");

exports.list = async (req, res, next) => {
  try {
    const { lat, lng, radiusKm, petFriendly, medical, limit = 20, offset = 0 } = req.query;
    // For scaffold, do simple filtering in DB where possible; real impl would use geospatial index
    const where = {};
    if (petFriendly !== undefined) where.petFriendly = petFriendly;
    if (medical !== undefined) where.medicalStaff = medical;
    const rows = await Shelter.findAll({ where, limit, offset, order: [["name", "ASC"]] });
    // TODO: if lat/lng/radius provided, filter by haversine distance
    res.json({ items: rows, count: rows.length });
  } catch (e) {
    next(e);
  }
};
