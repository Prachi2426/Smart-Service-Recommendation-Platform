const pool = require("../config/database");

const getRecommendations = async (req, res) => {

  try {

    const user_id = req.user.id;

    // Get favorite categories
    const favorites = await pool.query(

      `SELECT services.category
       FROM favorites
       JOIN services
       ON favorites.service_id = services.id
       WHERE favorites.user_id = $1`,

      [user_id]

    );

    const categories = favorites.rows.map(
      fav => fav.category
    );

    // No favorites yet
    if (categories.length === 0) {

      const services = await pool.query(
        "SELECT * FROM services LIMIT 5"
      );

      return res.status(200).json({
        recommendations: services.rows,
      });

    }

    // Recommended services
    const recommendations = await pool.query(

      `SELECT * FROM services
       WHERE category = ANY($1)
       LIMIT 10`,

      [categories]

    );

    res.status(200).json({
      recommendations: recommendations.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};

module.exports = {
  getRecommendations,
};