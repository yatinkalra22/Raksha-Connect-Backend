"use strict";

require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");
const yaml = require("js-yaml");
const fs = require("fs");

const { notFoundHandler, errorHandler } = require("./middleware/error");
const apiRoutes = require("./routes");

const app = express();

// Security and logging
app.use(helmet());
app.use(cors());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// Basic rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// Parsers
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

// Swagger docs
let openapiDoc = null;
try {
  const spec = fs.readFileSync(require("path").join(__dirname, "../docs/openapi.yaml"), "utf8");
  openapiDoc = yaml.load(spec);
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiDoc));
} catch (err) {
  // eslint-disable-next-line no-console
  console.warn("Swagger spec not found or invalid; /docs disabled.");
}

// API routes
app.use("/api", apiRoutes);

// 404 and error handlers
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
