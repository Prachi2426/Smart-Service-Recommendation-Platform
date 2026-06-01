const express = require("express");

const router = express.Router();

const {
  getAllServices,
  searchServices,
  getSingleService,
  getTrendingServices,
  getRecommendations,
  getNearbyServices,
} = require("../controllers/serviceController");

// GET ALL SERVICES
router.get("/", getAllServices);

// SEARCH SERVICES
router.get("/search", searchServices);

// NEARBY SERVICES
router.get("/nearby/all", getNearbyServices);

// TRENDING SERVICES
router.get(
  "/trending/all",
  getTrendingServices
);

// RECOMMENDATIONS
router.get(
  "/recommendations/:id",
  getRecommendations
);

// SINGLE SERVICE
router.get(
  "/:id",
  getSingleService
);

module.exports = router;