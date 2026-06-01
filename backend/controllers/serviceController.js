const pool = require("../config/database");


// GET ALL SERVICES
const getAllServices = async (req, res) => {

  try {

    const services = await pool.query(
      "SELECT * FROM services ORDER BY id ASC"
    );

    res.status(200).json({
      services: services.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};


// SEARCH SERVICES
const searchServices = async (req, res) => {

  try {

    const { keyword, city } = req.query;

    const services = await pool.query(

      `SELECT * FROM services
       WHERE
       (
         LOWER(name) LIKE LOWER($1)
         OR LOWER(category) LIKE LOWER($1)
       )
       AND
       (
         $2::text IS NULL
         OR LOWER(city) LIKE LOWER($2)
       )`,

      [
        `%${keyword || ""}%`,
        city ? `%${city}%` : null,
      ]

    );

    res.status(200).json({
      services: services.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};



// GET SINGLE SERVICE
const getSingleService = async (req, res) => {

  try {

    const { id } = req.params;

    const service = await pool.query(

      `SELECT * FROM services
       WHERE id = $1`,

      [id]

    );

    res.status(200).json({
      service: service.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};

const getTrendingServices = async (req, res) => {

  try {

    const services = await pool.query(

      `SELECT *
       FROM services
       ORDER BY rating DESC
       LIMIT 6`

    );

    res.status(200).json({
      services: services.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};

const getRecommendations = async (
  req,
  res
) => {

  try {

    const { id } = req.params;

    const currentService =
      await pool.query(

        `SELECT *
         FROM services
         WHERE id = $1`,

        [id]

      );

    if (
      currentService.rows.length === 0
    ) {

      return res.status(404).json({
        message: "Service not found",
      });

    }

    const category =
      currentService.rows[0].category;

    const recommendations =
      await pool.query(

        `SELECT *
         FROM services
         WHERE category = $1
         AND id != $2
         ORDER BY rating DESC
         LIMIT 4`,

        [category, id]

      );

    res.status(200).json({
      services:
        recommendations.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};

// GET NEARBY SERVICES
const getNearbyServices = async (req, res) => {
  try {
    const { latitude, longitude, radius } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({
        message: "Latitude and longitude are required",
      });
    }

    const userLat = parseFloat(latitude);
    const userLng = parseFloat(longitude);
    const searchRadius = parseFloat(radius) || 50; // default 50 km

    const services = await pool.query(
      `SELECT 
        *,
        (
          6371 * acos(
            cos(radians($1)) * 
            cos(radians(latitude)) * 
            cos(radians(longitude) - radians($2)) + 
            sin(radians($1)) * 
            sin(radians(latitude))
          )
        ) AS distance
       FROM services
       WHERE latitude IS NOT NULL AND longitude IS NOT NULL
       AND (
         6371 * acos(
           cos(radians($1)) * 
           cos(radians(latitude)) * 
           cos(radians(longitude) - radians($2)) + 
           sin(radians($1)) * 
           sin(radians(latitude))
         )
       ) <= $3
       ORDER BY distance ASC`,
      [userLat, userLng, searchRadius]
    );

    res.status(200).json({
      services: services.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};

module.exports = {
  getAllServices,
  searchServices,
  getSingleService,
  getTrendingServices,
  getRecommendations,
  getNearbyServices,
};