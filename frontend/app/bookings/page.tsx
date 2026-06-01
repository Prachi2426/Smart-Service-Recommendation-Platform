"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function BookingsPage() {

  const [bookings, setBookings] = useState<any[]>([]);

  const [bookingDate, setBookingDate] = useState("");

  const [bookedSlots, setBookedSlots] = useState<any[]>([]);

  const [selectedSlot, setSelectedSlot] = useState("");

  useEffect(() => {

    fetchBookings();

  }, []);

  // FETCH USER BOOKINGS
  const fetchBookings = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(

        "http://localhost:5000/api/bookings",

        {
          headers: {
            Authorization: token,
          },
        }

      );

      setBookings(response.data.bookings);

    } catch (error) {

      console.log(error);

    }

  };

  // ALL AVAILABLE SLOTS
  const allSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM",
  ];

  // FETCH BOOKED SLOTS
  const fetchBookedSlots = async (
    serviceId: number,
    date: string
  ) => {

    try {

      const response = await axios.get(

        `http://localhost:5000/api/bookings/slots?service_id=${serviceId}&booking_date=${date}`

      );

      setBookedSlots(
        response.data.bookedSlots
      );

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <section className="p-10">

        <h1 className="text-4xl font-bold mb-10">
          My Bookings
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {bookings.map((booking: any) => (

            <div
              key={booking.id}
              className="bg-white rounded-2xl shadow-lg p-6"
            >

              <h2 className="text-2xl font-bold">
                {booking.service_name}
              </h2>

              <p className="text-gray-600 mt-3">
                Booking Date:
              </p>

              <p className="font-semibold">
                {booking.booking_date}
              </p>

              <p className="mt-4 text-green-600 font-bold">
                Confirmed
              </p>

              {/* DATE SELECTOR */}

              <div className="mt-6">

                <input
                  type="date"
                  className="border p-2 rounded-lg w-full"
                  value={bookingDate}
                  onChange={(e) => {

                    setBookingDate(
                      e.target.value
                    );

                    fetchBookedSlots(
                      booking.service_id,
                      e.target.value
                    );

                  }}
                />

              </div>

              {/* SLOT SELECTOR */}

              <div className="mt-5">

                <h3 className="font-bold mb-3">
                  Available Slots
                </h3>

                <div className="flex flex-wrap gap-3">

                  {allSlots.map((slot) => {

                    const isBooked =
                      bookedSlots.some(
                        (item: any) =>
                          item.booking_time === slot
                      );

                    return (

                      <button
                        key={slot}
                        disabled={isBooked}
                        onClick={() =>
                          setSelectedSlot(slot)
                        }
                        className={`px-4 py-2 rounded-lg border

                        ${
                          isBooked
                            ? "bg-gray-400 text-white cursor-not-allowed"
                            : selectedSlot === slot
                            ? "bg-black text-white"
                            : "bg-white"
                        }`}
                      >

                        {slot}

                      </button>

                    );

                  })}

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>

  );

}