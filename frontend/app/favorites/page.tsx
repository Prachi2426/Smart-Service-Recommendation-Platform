"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";

export default function FavoritesPage() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {

    fetchFavorites();

  }, []);

  const fetchFavorites = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(

        "http://localhost:5000/api/favorites",

        {
          headers: {
            Authorization: token,
          },
        }

      );

      setFavorites(response.data.favorites);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <main className="min-h-screen bg-gray-100">

      <Navbar />

      <section className="p-10">

        <h1 className="text-4xl font-bold mb-10">
          My Favorites
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {favorites.map((service: any) => (

            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >

              <img
                src={service.image_url}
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

                <p className="mt-3 text-yellow-500">
                  ⭐ {service.rating}
                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>

  );

}