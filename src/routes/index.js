"use strict";

const { Router } = require("express");
const authRoutes = require("./v1/auth");
const shelterRoutes = require("./v1/shelters");
const alertRoutes = require("./v1/alerts");
const evacRoutes = require("./v1/evacuationRoutes");
const reportRoutes = require("./v1/communityReport");
const searchRoutes = require("./v1/search");

const router = Router();

router.use("/v1/auth", authRoutes);
router.use("/v1/shelters", shelterRoutes);
router.use("/v1/alerts", alertRoutes);
router.use("/v1/evacuation-routes", evacRoutes);
router.use("/v1/community-report", reportRoutes);
router.use("/v1/search", searchRoutes);

module.exports = router;
