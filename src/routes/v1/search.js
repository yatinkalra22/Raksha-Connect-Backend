"use strict";

const { Router } = require("express");
const { query } = require("express-validator");
const validate = require("../../utils/validate");
const searchController = require("../../controllers/searchController");

const router = Router();

router.get(
  "/keyword",
  [query("q").isString().notEmpty()],
  validate,
  searchController.keyword
);

router.get(
  "/semantic",
  [query("q").isString().notEmpty()],
  validate,
  searchController.semantic
);

module.exports = router;
