"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {

  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    alert("Logged out successfully");
    router.push("/");
  };

  return (

    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        AI Service Platform
      </h1>

      <div className="flex gap-6">

        <a href="/" className="hover:text-gray-300">
          Home
        </a>

        <a href="/services" className="hover:text-gray-300">
          Services
        </a>

        <a href="/favorites" className="hover:text-gray-300">
          Favorites
        </a>

        <a href="/bookings" className="hover:text-gray-300">
          Bookings
        </a>

        <a href="/admin" className="hover:text-gray-300">
          Admin
        </a>

        {isLoggedIn ? (
          <button
            onClick={handleLogout}
            className="hover:text-gray-300 bg-red-600 px-3 py-1 rounded hover:bg-red-700"
          >
            Logout
          </button>
        ) : (
          <a href="/login" className="hover:text-gray-300">
            Login
          </a>
        )}

      </div>

    </nav>

  );

}