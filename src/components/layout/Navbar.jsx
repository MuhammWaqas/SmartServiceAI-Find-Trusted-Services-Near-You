"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "@/redux/authSlice";
import { persistor } from "@/redux/store";

import { leftLinks, rightLinks } from "./navLinks";
import axiosInstance from "../../services/axiosInstance";
import clsx from "clsx";

export default function Navbar() {
  const pathname = usePathname();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const [serviceDropdown, setServiceDropdown] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  // 🔥 FIX: prevent SSR mismatch (VERY IMPORTANT)
  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    axiosInstance
      .get("/services/categories")
      .then((res) => setServiceDropdown(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleLogout = async () => {
    dispatch(logout());
    await persistor.purge();
  };

  // 🔥 WAIT FOR HYDRATION
  if (!hydrated) return null;

  return (
    <nav className="navbar navbar-expand-lg navbar-light px-4 px-lg-5 py-3 py-lg-0">

      {/* Logo */}
      <Link href="/" className="navbar-brand p-0">
        <h1 className="m-0">Smart Service</h1>
      </Link>

      {/* Mobile Toggle */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarCollapse"
      >
        <span className="fa fa-bars"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarCollapse">

        <div className="navbar-nav mx-auto py-0">

          {/* LEFT LINKS */}
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "nav-item nav-link",
                pathname === link.href && "active"
              )}
            >
              {link.label}
            </Link>
          ))}

          {/* SERVICES */}
          <div className="nav-item dropdown">
            <span className="nav-link dropdown-toggle" data-bs-toggle="dropdown">
              Services
            </span>
            <div className="dropdown-menu m-0">
              {serviceDropdown.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="dropdown-item"
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>

          {/* RIGHT LINKS */}
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "nav-item nav-link",
                pathname === link.href && "active"
              )}
            >
              {link.label}
            </Link>
          ))}

        </div>

        {/* AUTH SECTION */}
        {!user ? (
          <Link
            href="/auth/login"
            className="btn rounded-pill py-2 px-4 ms-3 d-none d-lg-block"
          >
            Login
          </Link>
        ) : (
          <div className="nav-item dropdown ms-3">

            <span
              className="d-flex align-items-center gap-2"
              data-bs-toggle="dropdown"
              style={{ cursor: "pointer" }}
            >

              {/* IMAGE */}
              <img
                src={
                  user?.image
                    ? `http://localhost:3000/uploads/users/${user.image}`
                    : "/default-user.png"
                }
                alt="user"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />

              <span className="fw-semibold">
                {user?.username}
              </span>

            </span>

            {/* DROPDOWN */}
            <div className="dropdown-menu dropdown-menu-end">

              <Link href="/myorder" className="dropdown-item">
                My Orders
              </Link>

              <Link href="/profile" className="dropdown-item">
                Profile
              </Link>

              <hr className="dropdown-divider" />

              <button
                onClick={handleLogout}
                className="dropdown-item text-danger"
              >
                Logout
              </button>

            </div>

          </div>
        )}

      </div>
    </nav>
  );
}
