const pool = require("../config/database");


// ADD REVIEW
const addReview = async (req, res) => {

  try {

    const user_id = req.user.id;

    const {
      service_id,
      rating,
      comment,
    } = req.body;

    await pool.query(

      `INSERT INTO reviews
      (user_id, service_id, rating, comment)
      VALUES ($1, $2, $3, $4)`,

      [
        user_id,
        service_id,
        rating,
        comment,
      ]

    );

    // UPDATE AVERAGE RATING

    const avgResult = await pool.query(

      `SELECT AVG(rating)
       FROM reviews
       WHERE service_id = $1`,

      [service_id]

    );

    const avgRating =
      parseFloat(
        avgResult.rows[0].avg
      ).toFixed(1);

    await pool.query(

      `UPDATE services
       SET rating = $1
       WHERE id = $2`,

      [avgRating, service_id]

    );

    res.status(201).json({
      message: "Review Added",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};


// GET SERVICE REVIEWS
const getServiceReviews = async (
  req,
  res
) => {

  try {

    const { service_id } = req.params;

    const reviews = await pool.query(

      `SELECT reviews.*, users.name
       FROM reviews
       JOIN users
       ON reviews.user_id = users.id
       WHERE service_id = $1
       ORDER BY reviews.id DESC`,

      [service_id]

    );

    res.status(200).json({
      reviews: reviews.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};


module.exports = {
  addReview,
  getServiceReviews,
};