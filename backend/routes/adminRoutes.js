const express = require("express");

const router = express.Router();
console.log("Admin routes loaded");

const adminMiddleware =
require("../middleware/adminMiddleware");

const {
  getAllUsers,
  getAllBookings,
  getAllReviews,
  addService,
  updateService,
  deleteService,
  getAnalytics,
} = require("../controllers/adminController");



router.get(
  "/users",
  adminMiddleware,
  getAllUsers
);

router.get(
  "/bookings",
  adminMiddleware,
  getAllBookings
);

router.get(
  "/reviews",
  adminMiddleware,
  getAllReviews
);

router.get(
  "/analytics",
  adminMiddleware,
  getAnalytics
);

router.post(
  "/services",
  adminMiddleware,
  addService
);

router.put(
  "/services/:id",
  adminMiddleware,
  updateService
);

router.delete(
  "/services/:id",
  adminMiddleware,
  deleteService
);

module.exports = router;