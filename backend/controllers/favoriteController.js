const pool = require("../config/database");


// ADD FAVORITE
const addFavorite = async (req, res) => {

  try {

    const user_id = req.user.id;

    const { service_id } = req.body;

    const favorite = await pool.query(

      `INSERT INTO favorites
       (user_id, service_id)
       VALUES ($1, $2)
       RETURNING *`,

      [user_id, service_id]

    );

    res.status(201).json({
      message: "Added to favorites",
      favorite: favorite.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};


// GET USER FAVORITES
const getFavorites = async (req, res) => {

  try {

    const user_id = req.user.id;

    const favorites = await pool.query(

      `SELECT favorites.id,
              services.name,
              services.category,
              services.rating,
              services.city
       FROM favorites
       JOIN services
       ON favorites.service_id = services.id
       WHERE favorites.user_id = $1`,

      [user_id]

    );

    res.status(200).json({
      favorites: favorites.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};


module.exports = {
  addFavorite,
  getFavorites,
};