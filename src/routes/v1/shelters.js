"use strict";

const { Router } = require("express");
const { query } = require("express-validator");
const validate = require("../../utils/validate");
const shelterController = require("../../controllers/shelterController");

const router = Router();

router.get(
  "/",
  [
    query("lat").optional().isFloat({ min: -90, max: 90 }),
    query("lng").optional().isFloat({ min: -180, max: 180 }),
    query("radiusKm").optional().isFloat({ min: 0.1, max: 500 }),
    query("petFriendly").optional().isBoolean().toBoolean(),
    query("medical").optional().isBoolean().toBoolean(),
    query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
    query("offset").optional().isInt({ min: 0 }).toInt()
  ],
  validate,
  shelterController.list
);

module.exports = router;
