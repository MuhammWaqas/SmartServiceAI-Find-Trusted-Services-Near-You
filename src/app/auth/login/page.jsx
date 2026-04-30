"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import Link from "next/link";
import { login } from "@/redux/authSlice";
import axiosInstance from "@/services/axiosInstance";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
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
  //     // Yeh tareeka behtar hai errors catch karne ka
  //     const message = err.response?.data?.message || "Something went wrong";
  //     setError(message);
  //   }
  // };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axiosInstance.post("/auth/login", {
        email,
        password,
      });

      const { access_token, user } = res.data;
      console.log("LOGIN RESPONSE:", res.data);

      localStorage.setItem("access_token", access_token);

      dispatch(
        login({
          user,
          token: access_token,
        })
      );

      router.push("/");

    } catch (err) {
      console.log("LOGIN ERROR:", err);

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
        <h2 className="text-center text-white mb-3">Login</h2>
        <p className="text-center mb-4">Welcome Back!</p>

        <form onSubmit={handleLogin}>
          <div className="input-box mb-4">
            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-box mb-3">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-danger">{error}</p>}

          <button className="login-btn mb-4" type="submit">
            Login
          </button>
        </form>

        <p className="text-center text-secondary">
          Don't Have an account?

          <Link href="/auth/signup" className="text-info">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
