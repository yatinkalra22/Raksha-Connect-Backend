"use strict";

const { Router } = require("express");
const { body } = require("express-validator");
const validate = require("../../utils/validate");
const reportController = require("../../controllers/reportController");

const router = Router();

router.post(
  "/",
  [
    body("type").isString().notEmpty(),
    body("description").isString().notEmpty(),
    body("lat").isFloat({ min: -90, max: 90 }),
    body("lng").isFloat({ min: -180, max: 180 }),
    body("contact").optional().isString()
  ],
  validate,
  reportController.create
);

module.exports = router;
