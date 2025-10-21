"use strict";

const app = require("./app");
const { sequelize } = require("./db/sequelize");
const { redis } = require("./cache/redis");

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    // Init DB
    await sequelize.authenticate();
    // For initial scaffold, sync models in dev; use migrations in real env
    if (process.env.NODE_ENV !== "production") {
      await sequelize.sync({ alter: false });
    }

    // Init Redis (optional)
    if (redis) {
      await redis.connect().catch(() => {});
    }

    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Raksha Connect backend listening on port ${PORT}`);
    });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

start();
