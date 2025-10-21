"use strict";

const { Report } = require("../db/sequelize");

exports.create = async (req, res, next) => {
  try {
    const { type, description, lat, lng, contact } = req.body;
    const created = await Report.create({ type, description, lat, lng, contact, status: "pending" });
    res.status(201).json({ id: created.id, status: created.status });
  } catch (e) {
    next(e);
  }
};
