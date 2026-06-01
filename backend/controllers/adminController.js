const pool = require("../config/database");

// GET ALL USERS
const getAllUsers = async (
  req,
  res
) => {

  try {

    const users =
      await pool.query(

        `SELECT
          id,
          name,
          email,
          role,
          created_at
         FROM users
         ORDER BY id ASC`

      );

    res.status(200).json({
      users: users.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};
// GET ALL BOOKINGS
const getAllBookings = async (
  req,
  res
) => {

  try {

    const bookings =
      await pool.query(

        `SELECT
          bookings.id,
          users.name,
          services.name AS service_name,
          bookings.booking_date,
          bookings.booking_time
         FROM bookings
         JOIN users
           ON bookings.user_id = users.id
         JOIN services
           ON bookings.service_id = services.id
         ORDER BY bookings.id DESC`

      );

    res.status(200).json({
      bookings: bookings.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};

// GET ALL REVIEWS
const getAllReviews = async (
  req,
  res
) => {

  try {

    const reviews =
      await pool.query(

        `SELECT
          reviews.id,
          users.name,
          services.name AS service_name,
          reviews.rating,
          reviews.comment
         FROM reviews
         JOIN users
           ON reviews.user_id = users.id
         JOIN services
           ON reviews.service_id = services.id
         ORDER BY reviews.id DESC`

      );

      console.log("REVIEWS:", reviews.rows);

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

// ADD NEW SERVICE
const addService = async (req, res) => {
  try {
    const {
      name,
      category,
      city,
      description,
      price,
      image_url,
      rating,
      latitude,
      longitude,
    } = req.body;

    if (
      !name ||
      !category ||
      !city ||
      !description
    ) {
      return res.status(400).json({
        message:
          "Name, category, city, and description are required",
      });
    }

    const newService = await pool.query(
      `INSERT INTO services
       (name, category, city, description, price, image_url, rating, latitude, longitude)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,

      [
        name,
        category,
        city,
        description,
        price || null,
        image_url || null,
        rating || 0,
        latitude || null,
        longitude || null,
      ]
    );

    res.status(201).json({
      message: "Service added successfully",
      service: newService.rows[0],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// UPDATE SERVICE
const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      category,
      city,
      description,
      price,
      image_url,
      rating,
      latitude,
      longitude,
    } = req.body;

    if (
      !name ||
      !category ||
      !city ||
      !description
    ) {
      return res.status(400).json({
        message:
          "Name, category, city, and description are required",
      });
    }

    const updatedService = await pool.query(
      `UPDATE services
       SET name = $1, category = $2, city = $3, description = $4,
           price = $5, image_url = $6, rating = $7, latitude = $8, longitude = $9
       WHERE id = $10
       RETURNING *`,

      [
        name,
        category,
        city,
        description,
        price || null,
        image_url || null,
        rating || 0,
        latitude || null,
        longitude || null,
        id,
      ]
    );

    if (updatedService.rows.length === 0) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    res.status(200).json({
      message: "Service updated successfully",
      service: updatedService.rows[0],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// DELETE SERVICE
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `DELETE FROM services
       WHERE id = $1
       RETURNING id`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    res.status(200).json({
      message: "Service deleted successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// GET ANALYTICS
const getAnalytics = async (req, res) => {
  try {
    // Total Users
    const totalUsers = await pool.query(
      "SELECT COUNT(*) as count FROM users"
    );

    // Total Services
    const totalServices = await pool.query(
      "SELECT COUNT(*) as count FROM services"
    );

    // Total Bookings
    const totalBookings = await pool.query(
      "SELECT COUNT(*) as count FROM bookings"
    );

    // Total Reviews
    const totalReviews = await pool.query(
      "SELECT COUNT(*) as count FROM reviews"
    );

    // Most Booked Service
    const mostBookedService = await pool.query(
      `SELECT services.id, services.name, COUNT(bookings.id) as booking_count
       FROM services
       LEFT JOIN bookings ON services.id = bookings.service_id
       GROUP BY services.id, services.name
       ORDER BY booking_count DESC
       LIMIT 1`
    );

    // Most Popular Category
    const mostPopularCategory = await pool.query(
      `SELECT category, COUNT(*) as count
       FROM services
       GROUP BY category
       ORDER BY count DESC
       LIMIT 1`
    );

    res.status(200).json({
      analytics: {
        totalUsers: totalUsers.rows[0].count,
        totalServices: totalServices.rows[0].count,
        totalBookings: totalBookings.rows[0].count,
        totalReviews: totalReviews.rows[0].count,
        mostBookedService: mostBookedService.rows[0] || null,
        mostPopularCategory: mostPopularCategory.rows[0] || null,
      },
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getAllUsers,
  getAllBookings,
  getAllReviews,
  addService,
  updateService,
  deleteService,
  getAnalytics,
};