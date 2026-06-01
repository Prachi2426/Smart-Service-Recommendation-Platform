const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  addFavorite,
  getFavorites,
} = require("../controllers/favoriteController");


// ADD FAVORITE
router.post("/", authMiddleware, addFavorite);


// GET FAVORITES
router.get("/", authMiddleware, getFavorites);


module.exports = router;