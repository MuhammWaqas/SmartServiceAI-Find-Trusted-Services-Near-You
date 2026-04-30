"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getServices } from "@/services/servicesApi"; //

export default function PopularServices() {

  const [services, setServices] = useState([]);

  useEffect(() => {
    const loadServices = async () => {
      try {
        const data = await getServices();
        console.log("SERVICE:", data);
        setServices(data); // already approved from backend
      } catch (err) {
        console.error("Error fetching services:", err);
      }
    };

    loadServices();
  }, []);

  return (
    <div>
      <>
        <div className="container-xxl py-5 bg-primary hero-header">
          <div className="container my-5 py-5 px-lg-5">
            <div className="row g-5 py-5">
              <div className="col-12 text-center">
                <h1 className="text-white animated slideInDown">Services</h1>
                <hr className="bg-white mx-auto mt-0" style={{ width: 90 }} />
                <nav aria-label="breadcrumb">
                  <ol className="breadcrumb justify-content-center">
                    <li className="breadcrumb-item">
                      <a className="text-white" href="#">
                        Home
                      </a>
                    </li>
                    <li className="breadcrumb-item">
                      <a className="text-white" href="#">
                        Pages
                      </a>
                    </li>
                    <li
                      className="breadcrumb-item text-white active"
                      aria-current="page"
                    >
                      Services
                    </li>
                  </ol>
                </nav>
              </div>
            </div>
          </div>
        </div>
        {/* Service Start */}
        <div className="container-xxl py-5">
          <div className="container py-5 px-lg-5">
            <div className="wow fadeInUp" data-wow-delay="0.1s">
              {/* <p className="section-title text-secondary justify-content-center">
                                <span />
                                Our Services
                                <span />
                            </p> */}
              <h1 className="text-center mb-5">What Solutions We Provide</h1>
            </div>
            <div className="row g-4 mt-3">

              {services.map((service, idx) => (
                <div
                  className="col-md-3 col-6 wow fadeInUp"
                  key={service._id || idx}
                  data-wow-delay="0.5s"
                >
                  <div className="service-item d-flex flex-column text-center rounded">

                    {/* <Link
                                        className="flex-row align-items-center p-3 text-decoration-none text-dark"
                                        href={`/services/${service.categorySlug}`}
                                    > */}

                    <Link
                      className={`flex-row align-items-center p-3 text-decoration-none text-dark ${!service?.category?.slug ? "disabled" : ""
                        }`}
                      href={`/services/${service.category}`}

                    >


                      <div className="service-icon flex-shrink-0">
                        <img
                          // src={service.image || "/placeholder.png"}
                          src={
                            service?.images?.[0]
                              ? `https://smartservicebackend-production.up.railway.app/uploads/services/${service.images[0]}`
                              : "/default-service.png"
                          }
                          alt={service.name}
                          className="img-fluid"
                          style={{
                            objectFit: "contain",
                            width: "60px",
                            height: "60px",
                          }}
                        />
                      </div>

                      <div>
                        <h5 className="mb-3">{service.name}</h5>
                      </div>

                    </Link>

                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
        {/* Service End */}
      </>

    </div>
  )
}
