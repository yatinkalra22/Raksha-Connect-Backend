"use strict";

const { Router } = require("express");
const { query } = require("express-validator");
const validate = require("../../utils/validate");
const evacController = require("../../controllers/evacController");

const router = Router();

router.get(
  "/",
  [
    query("lat").optional().isFloat({ min: -90, max: 90 }),
    query("lng").optional().isFloat({ min: -180, max: 180 }),
    query("incidentId").optional().isString()
  ],
  validate,
  evacController.list
);

module.exports = router;
