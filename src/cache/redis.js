"use strict";

const { createClient } = require("redis");

let redis = null;
try {
  const url = process.env.REDIS_URL;
  if (url) {
    redis = createClient({ url });
    redis.on("error", (err) => console.error("Redis Client Error", err));
  }
} catch (e) {
  // eslint-disable-next-line no-console
  console.warn("Redis not configured; caching disabled.");
}

module.exports = { redis };
