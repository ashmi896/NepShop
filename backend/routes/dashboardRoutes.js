const express = require("express");

const router = express.Router();

const {
  getDashboardStats,
  getRevenueChart,
} = require(
  "../controllers/dashboardController"
);

router.get(
  "/stats",
  getDashboardStats
);

router.get(
  "/revenue-chart",
  getRevenueChart
);

module.exports = router;