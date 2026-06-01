"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async () => {

    try {

      const response = await axios.post(

        "http://localhost:5000/api/auth/login",

        {
          email,
          password,
        }

      );

      // SAVE TOKEN
      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login Successful");

      router.push("/services");

    } catch (error: any) {

      console.log(error);

      alert("Login Failed");

    }

  };

  return (

    <main className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-lg w-[400px]">

        <h1 className="text-3xl font-bold mb-8 text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-lg mb-6"
        />

        <button
          onClick={loginUser}
          className="w-full bg-black text-white py-3 rounded-lg"
        >
          Login
        </button>

      </div>

    </main>

  );

}