const pool = require("../config/database");


// CREATE BOOKING
const createBooking = async (req, res) => {

  try {

    const {
      service_id,
      booking_date,
      booking_time,
    } = req.body;

    const user_id = req.user.id;

    const booking = await pool.query(

      `INSERT INTO bookings
      (
        user_id,
        service_id,
        booking_date,
        booking_time
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *`,

      [
        user_id,
        service_id,
        booking_date,
        booking_time,
      ]

    );

    res.status(201).json({
      message: "Booking created successfully",
      booking: booking.rows[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};


// GET BOOKINGS
const getBookings = async (req, res) => {

  try {

    const user_id = req.user.id;

    const bookings = await pool.query(

      `SELECT
        bookings.id,
        bookings.booking_date,
        bookings.booking_time,
        services.name AS service_name
      FROM bookings
      JOIN services
      ON bookings.service_id = services.id
      WHERE bookings.user_id = $1
      ORDER BY bookings.id DESC`,

      [user_id]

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


// GET BOOKED SLOTS
const getBookedSlots = async (req, res) => {

  try {

    const {
      service_id,
      booking_date,
    } = req.query;

    const bookedSlots = await pool.query(

      `SELECT booking_time
       FROM bookings
       WHERE service_id = $1
       AND booking_date = $2`,

      [service_id, booking_date]

    );

    res.status(200).json({
      bookedSlots: bookedSlots.rows,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

};


module.exports = {
  createBooking,
  getBookings,
  getBookedSlots,
};