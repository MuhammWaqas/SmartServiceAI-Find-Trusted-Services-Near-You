"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import axiosInstance from "@/services/axiosInstance";
import Link from "next/link";

export default function Signup() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   setError("");

  //   try {
  //     const res = await axiosInstance.post("auth/login", { email, password });

  //     const { access_token, user } = res.data;

  //     console.log(res, access_token)

  //     // Save token
  //     localStorage.setItem("access_token", access_token);
  //     localStorage.setItem("user", JSON.stringify(user));


  //     router.push("/");

  //   } catch (err) {
  //     console.error("Login failed:", err);
  //     setError(err.response?.data?.message || "Login failed");
  //   }
  // };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axiosInstance.post("/auth/signup", {
        username,
        email,
        password,
      });


      router.push("/auth/login");

    } catch (err) {
      console.log("SignUp ERROR:", err);

      const message =
        err.response?.data?.message || "Something went wrong";

      setError(message);
    }
  };

  return (
    <div className="login-page">
      <div className="logo">
        <svg width={30} height={30} viewBox="0 0 492.481 492.481">
          <polygon
            fill="#0077FF"
            points="25.687,297.141 135.735,0 271.455,0 161.398,297.141"
          />
        </svg>
        <h4 className="text-primary m-0">Logo</h4>
      </div>

      <div className="login-card shadow">
        <h2 className="text-center text-white mb-3">Create Account</h2>
        <p className="text-center mb-4">Create your account now!</p>

        <form onSubmit={handleSignup}>
          <div className="input-box mb-4">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-box mb-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-box mb-3">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="text-danger">{error}</p>}

          <button className="login-btn mb-4" type="submit">
            Signup
          </button>
        </form>

        <p className="text-center text-secondary">
          Already have an account?
          <Link href="/auth/login" className="text-info">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
