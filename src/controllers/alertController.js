"use strict";

const { Alert } = require("../db/sequelize");

exports.list = async (req, res, next) => {
  try {
    const { region, type, limit = 20, offset = 0 } = req.query;
    const where = {};
    if (region) where.region = region;
    if (type) where.type = type;
    const rows = await Alert.findAll({ where, limit, offset, order: [["createdAt", "DESC"]] });
    res.json({ items: rows, count: rows.length });
  } catch (e) {
    next(e);
  }
};
