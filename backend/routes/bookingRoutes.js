const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createBooking,
  getBookings,
  getBookedSlots,
} = require("../controllers/bookingController");


// CREATE BOOKING
router.post("/", authMiddleware, createBooking);


// GET BOOKINGS
router.get("/", authMiddleware, getBookings);


// GET BOOKED SLOTS
router.get("/slots", getBookedSlots);


module.exports = router;