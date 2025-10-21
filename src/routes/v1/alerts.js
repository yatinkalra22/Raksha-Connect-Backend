"use strict";

const { Router } = require("express");
const { query } = require("express-validator");
const validate = require("../../utils/validate");
const alertController = require("../../controllers/alertController");

const router = Router();

router.get(
  "/",
  [
    query("region").optional().isString(),
    query("type").optional().isString(),
    query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
    query("offset").optional().isInt({ min: 0 }).toInt()
  ],
  validate,
  alertController.list
);

module.exports = router;
