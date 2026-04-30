"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";
import toast from "react-hot-toast";

import { addToCart } from "../../../redux/slice";
import { getServicesByCategory } from "@/services/servicesApi";

export default function CategoryPage() {
  const { category } = useParams();
  const [services, setServices] = useState([]);

  const dispatch = useDispatch();
  const router = useRouter();

  // FIX: ADD USER FROM REDUX
  const { user } = useSelector((state) => state.auth);

  // FETCH SERVICES
  useEffect(() => {
    if (!category) return;

    const fetchData = async () => {
      const data = await getServicesByCategory(category);
      setServices(data || []);
    };

    fetchData();
  }, [category]);

  // BOOK NOW HANDLER
  const handleBookNow = (item) => {
    console.log("CLICKED:", item);

    // AUTH CHECK FROM REDUX
    if (!user) {
      localStorage.setItem(
        "redirectAfterLogin",
        `/category/${category}`
      );

      localStorage.setItem(
        "pendingItem",
        JSON.stringify(item)
      );

      router.push("/auth/login");
      return;
    }

    // LOGGED IN → ADD TO CART
    dispatch(addToCart(item));

    // toast.success("Added to cart");

    toast.custom((t) => (
      <div
        className={`bg-white shadow-lg rounded-4 p-3 d-flex align-items-center justify-content-between gap-3 
    ${t.visible ? "animate__animated animate__fadeInRight" : "animate__animated animate__fadeOutRight"}`}
        style={{ minWidth: "280px", borderLeft: "5px solid #0d6efd" }}
      >

        {/* Icon */}
        <div
          className="d-flex align-items-center justify-content-center"
          style={{
            width: "45px",
            height: "45px",
            borderRadius: "50%",
            background: "#e7f1ff",
            color: "#0d6efd",
            fontSize: "18px",
          }}
        >
          <FaShoppingCart />
        </div>

        {/* Content */}
        <div className="flex-grow-1">
          <div className="fw-bold text-dark">{item.name}</div>
          <small className="text-muted">Added to cart</small>
          <div className="fw-semibold text-primary">PKR {item.price}</div>
        </div>

        {/* Button */}
        <button
          className="btn btn-primary btn-sm rounded-pill px-3"
          onClick={() => {
            router.push("/cart");
            toast.dismiss(t.id);
          }}
        >
          View
        </button>
      </div>
    ));
  };

  return (
    <div className="container-xxl bg-white p-0">

      {/* HERO */}
      <div className="container-xxl py-5 bg-primary hero-header">
        <div className="container my-5 py-5 px-lg-5">
          <div className="row g-5 py-5">
            <div className="col-12 text-center">

              <h1 className="text-white">
                {category?.charAt(0).toUpperCase() + category?.slice(1)}
              </h1>

              <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />

            </div>
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section className="popular-container py-5">
        <div className="container">

          <div className="row g-4 mt-3">

            {services.map((item) => (
              <div className="col-md-3 col-6" key={item._id}>

                <div className="service-item text-center rounded shadow p-3">

                  <img
                    src={
                      item?.images?.[0]
                        ? `https://smartservicebackend-production.up.railway.app/uploads/services/${item.images[0]}`
                        : "/default-service.png"
                    }
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "contain",
                    }}
                  />

                  <h5 className="mt-2">{item.name}</h5>

                  <h6 className="text-muted">PKR {item.price}</h6>

                  <button
                    onClick={() => handleBookNow(item)}
                    style={{
                      padding: "10px 20px",
                      borderRadius: "20px",
                      background: "orange",
                      color: "white",
                      border: "none",
                      marginTop: "10px",
                    }}
                  >
                    Book Now
                  </button>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}
