"use client";

import { use, useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../../components/Navbar";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

const Map = dynamic(
  () => import("../../../components/Map"),
  {
    ssr: false,
  }
);

export default function ServiceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {

  const { id } = use(params);

  const [service, setService] = useState<any>(null);
  const [bookingDate, setBookingDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookedSlots, setBookedSlots] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [ recommendations,setRecommendations] =useState<any[]>([]);
  const fetchRecommendations =
async () => {

  try {

    const response =
      await axios.get(

        `http://localhost:5000/api/services/recommendations/${id}`

      );

    setRecommendations(
      response.data.services
    );

  } catch (error) {

    console.log(error);

  }

};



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

  const currentHour = new Date().getHours();

  useEffect(() => {

    fetchService();

    fetchReviews();

    fetchRecommendations();

  }, []);

  // FETCH SERVICE
  const fetchService = async () => {

    try {

      const response = await axios.get(
        `http://localhost:5000/api/services/${id}`
      );

      setService(response.data.service);

    } catch (error) {

      console.log(error);

    }

  };

  // FETCH BOOKED SLOTS
  const fetchBookedSlots = async (
    date: string
  ) => {

    try {

      const response = await axios.get(
        `http://localhost:5000/api/bookings/slots?service_id=${id}&booking_date=${date}`
      );

      setBookedSlots(
        response.data.bookedSlots
      );

    } catch (error) {

      console.log(error);

    }

  };

  // CREATE BOOKING
  const createBooking = async () => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(

        "http://localhost:5000/api/bookings",

        {
          service_id: id,
          booking_date: bookingDate,
          booking_time: selectedSlot,
        },

        {
          headers: {
            Authorization: token,
          },
        }

      );

      alert("Booking Successful");

    } catch (error) {

      console.log(error);

      alert("Booking Failed");

    }

  };

  // FETCH REVIEWS
  const fetchReviews = async () => {

    try {

      const response = await axios.get(

        `http://localhost:5000/api/reviews/${id}`

      );

      setReviews(response.data.reviews);

    } catch (error) {

      console.log(error);

    }

  };

  // ADD REVIEW
  const addReview = async () => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(

        "http://localhost:5000/api/reviews",

        {
          service_id: id,
          rating,
          comment,
        },

        {
          headers: {
            Authorization: token,
          },
        }

      );

      alert("Review Added");

      fetchReviews();

      setRating("");

      setComment("");

    } catch (error) {

      console.log(error);

      alert("Login Required");

    }

  };

  if (!service) {

    return <h1 className="p-10">Loading...</h1>;

  }

  const openingHour = parseInt(
    service.opening_time.split(":")[0]
  );

  const closingHour = parseInt(
    service.closing_time.split(":")[0]
  );

  const isOpen =
    currentHour >= openingHour &&
    currentHour < closingHour;

  return (

    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <section className="max-w-5xl mx-auto p-10">

        <img
          src={service.image_url}
          alt={service.name}
          className="w-full h-[400px] object-cover rounded-2xl"
        />

        <div className="bg-white p-8 rounded-2xl shadow-lg mt-8">

          <h1 className="text-4xl font-bold">
            {service.name}
          </h1>

          <p className="text-gray-600 mt-3">
            {service.category} • {service.city}
          </p>

          <p className="text-yellow-500 mt-3 text-xl">
            ⭐ {service.rating}
          </p>

          <p className="mt-3 text-gray-600">
            ⏰ {service.opening_time} - {service.closing_time}
          </p>

          <p
            className={`mt-2 font-semibold ${
              isOpen
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {isOpen
              ? "🟢 Open Now"
              : "🔴 Closed"}
          </p>

          <p className="mt-5 text-gray-700">
            {service.description}
          </p>
          <div className="mt-10">

  <h2 className="text-2xl font-bold mb-5">
    Nearby Location
  </h2>

  <Map
    lat={Number(service.latitude)}
    lng={Number(service.longitude)}
    name={service.name}
  />

</div>

          {/* BOOKING */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-4">
              Book Appointment
            </h2>

            <input
              type="date"
              value={bookingDate}
              onChange={(e) => {

                setBookingDate(
                  e.target.value
                );

                fetchBookedSlots(
                  e.target.value
                );

              }}
              className="border p-3 rounded-lg"
            />

            <div className="grid grid-cols-3 gap-4 mt-6">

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
                    className={`p-3 rounded-lg border font-semibold

                    ${
                      isBooked
                        ? "bg-gray-300 cursor-not-allowed"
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

            <button
              onClick={createBooking}
              className="mt-8 bg-green-600 text-white px-6 py-3 rounded-xl"
            >
              Confirm Booking
            </button>

          </div>

          {/* REVIEWS */}

          <div className="mt-16">

  <h2 className="text-3xl font-bold mb-6">
    🤖 Recommended Services
  </h2>

  <div className="grid grid-cols-2 gap-6">

    {recommendations.map(
      (item: any) => (

        <div
          key={item.id}
          className="bg-gray-100 p-5 rounded-2xl"
        >

          <h3 className="font-bold">
            {item.name}
          </h3>

          <p>
            {item.category}
          </p>

          <p>
            ⭐ {item.rating}
          </p>

        </div>

      )
    )}

  </div>

</div>

          <div className="mt-16">

            <h2 className="text-3xl font-bold mb-6">
              Reviews
            </h2>

            <div className="bg-gray-100 p-6 rounded-2xl">

              <select
                value={rating}
                onChange={(e) =>
                  setRating(e.target.value)
                }
                className="border p-3 rounded-lg w-full"
              >

                <option value="">
                  Select Rating
                </option>

                <option value="1">
                  ⭐ 1
                </option>

                <option value="2">
                  ⭐ 2
                </option>

                <option value="3">
                  ⭐ 3
                </option>

                <option value="4">
                  ⭐ 4
                </option>

                <option value="5">
                  ⭐ 5
                </option>

              </select>

              <textarea
                placeholder="Write review..."
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
                className="border p-3 rounded-lg w-full mt-4"
              />

              <button
                onClick={addReview}
                className="mt-4 bg-black text-white px-6 py-3 rounded-xl"
              >
                Submit Review
              </button>

            </div>

            <div className="mt-8 space-y-5">

              {reviews.map((review: any) => (

                <div
                  key={review.id}
                  className="bg-gray-100 p-5 rounded-2xl"
                >

                  <h3 className="font-bold text-lg">
                    {review.name}
                  </h3>

                  <p className="text-yellow-500 mt-2">
                    ⭐ {review.rating}
                  </p>

                  <p className="mt-3 text-gray-700">
                    {review.comment}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

    </main>

  );

}