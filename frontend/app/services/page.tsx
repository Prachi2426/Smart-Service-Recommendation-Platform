"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function ServicesPage() {

  const [services, setServices] = useState<any[]>([]);
  const [keyword, setKeyword] = useState("");
  const [city, setCity] = useState("");
  const [userLat, setUserLat] = useState<number | null>(null);

const [userLng, setUserLng] = useState<number | null>(null);

  useEffect(() => {

    fetchServices();

  }, []);
  useEffect(() => {

  if (!userLat || !userLng) return;

  const sortedServices = [...services].sort(
    (a: any, b: any) => {

      const distanceA =
        calculateDistance(
          userLat,
          userLng,
          Number(a.latitude),
          Number(a.longitude)
        );

      const distanceB =
        calculateDistance(
          userLat,
          userLng,
          Number(b.latitude),
          Number(b.longitude)
        );

      return distanceA - distanceB;

    }
  );

  setServices(sortedServices);

}, [userLat, userLng]);

  // FETCH ALL SERVICES
  const fetchServices = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/services"
      );

      setServices(response.data.services);

    } catch (error) {

      console.log(error);

    }

  };

  // SEARCH SERVICES
  
  const searchServices = async () => {

    try {

      const response = await axios.get(

        `http://localhost:5000/api/services/search?keyword=${keyword}&city=${city}`

      );

      setServices(response.data.services);

    } catch (error) {

      console.log(error);

    }

  };
  const getMyLocation = () => {

  navigator.geolocation.getCurrentPosition(

    async (position) => {

      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      setUserLat(lat);

      setUserLng(lng);

      alert("Location Found");

      // Fetch nearby services from backend
      try {
        const response = await axios.get(
          `http://localhost:5000/api/services/nearby/all?latitude=${lat}&longitude=${lng}&radius=50`
        );
        setServices(response.data.services);
      } catch (error) {
        console.log(error);
        alert("Error fetching nearby services");
      }

    },

    (error) => {

      console.log(error);

      alert("Location Permission Denied");

    }

  );

};
const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {

  const R = 6371;

  const dLat =
    ((lat2 - lat1) * Math.PI) / 180;

  const dLon =
    ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) *
      Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c =
    2 * Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return R * c;
};

  // ADD FAVORITE
  const addFavorite = async (
    serviceId: number
  ) => {

    try {

      const token = localStorage.getItem("token");

      await axios.post(

        "http://localhost:5000/api/favorites",

        {
          service_id: serviceId,
        },

        {
          headers: {
            Authorization: token,
          },
        }

      );

      alert("Added to Favorites");

    } catch (error) {

      console.log(error);

      alert("Login Required");

    }

  };

  return (

    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <section className="p-10">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-10">

          <h1 className="text-4xl font-bold">
            All Services
          </h1>

          <div className="flex gap-3">

            <input
              type="text"
              placeholder="Search services..."
              value={keyword}
              onChange={(e) =>
                setKeyword(e.target.value)
              }
              className="border px-4 py-2 rounded-lg"
            />

            <input
              type="text"
              placeholder="Enter city..."
              value={city}
              onChange={(e) =>
                setCity(e.target.value)
              }
              className="border px-4 py-2 rounded-lg"
            />

            <div className="flex gap-2">

  <button
    onClick={searchServices}
    className="bg-black text-white px-5 py-2 rounded-lg"
  >
    Search
  </button>

  <button
    onClick={getMyLocation}
    className="bg-green-600 text-white px-5 py-2 rounded-lg"
  >
    📍 Near Me
  </button>

</div>
          </div>

        </div>

        {/* SERVICES GRID */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {services.map((service: any) => (

            <Link
              href={`/services/${service.id}`}
              key={service.id}
            >

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition duration-300 cursor-pointer">

                <img
                  src={
                    service.image_url ||
                    "https://images.unsplash.com/photo-1552566626-52f8b828add9"
                  }
                  alt={service.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">

                  <h2 className="text-2xl font-bold">
                    {service.name}
                  </h2>

                  <p className="text-gray-600 mt-2">
  {service.category} • {service.city}
</p>

{userLat && userLng && (
  <p className="text-blue-600 mt-2 font-semibold">
    📍 {service.distance ? service.distance.toFixed(1) : calculateDistance(
      userLat,
      userLng,
      Number(service.latitude),
      Number(service.longitude)
    ).toFixed(1)} km away
  </p>
)}
                  <p className="mt-3 text-yellow-500 font-bold">
                    ⭐ {service.rating}
                  </p>

                  <p className="mt-2 text-gray-700">
                    {service.description}
                  </p>

                  <button
                    onClick={(e) => {

                      e.preventDefault();

                      addFavorite(service.id);

                    }}
                    className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg"
                  >
                    ❤️ Favorite
                  </button>

                </div>

              </div>

            </Link>

          ))}

        </div>

      </section>

    </main>

  );

}