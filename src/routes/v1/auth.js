"use strict";

const { Router } = require("express");
const { body } = require("express-validator");
const jwt = require("jsonwebtoken");
const validate = require("../../utils/validate");

const router = Router();

router.post(
  "/login",
  [body("email").isEmail(), body("password").isLength({ min: 6 })],
  validate,
  async (req, res) => {
    // Mock user auth – replace with real user lookup and password check
    const { email } = req.body;
    const token = jwt.sign({ sub: email, role: "user" }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    });
    res.json({ token });
  }
);

module.exports = router;
