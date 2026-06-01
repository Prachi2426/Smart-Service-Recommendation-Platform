const express = require("express");

const router = express.Router();

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const {
  addReview,
  getServiceReviews,
} = require(
  "../controllers/reviewController"
);


// ADD REVIEW
router.post(
  "/",
  authMiddleware,
  addReview
);


// GET REVIEWS OF SERVICE
router.get(
  "/:service_id",
  getServiceReviews
);


module.exports = router;