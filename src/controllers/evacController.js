"use strict";

const { EvacuationRoute } = require("../db/sequelize");

exports.list = async (req, res, next) => {
  try {
    const { lat, lng, incidentId } = req.query;
    const where = {};
    if (incidentId) where.incidentId = incidentId;
    const rows = await EvacuationRoute.findAll({ where, order: [["createdAt", "DESC"]] });
    // TODO: If lat/lng provided, sort by proximity to start point
    res.json({ items: rows, count: rows.length });
  } catch (e) {
    next(e);
  }
};
