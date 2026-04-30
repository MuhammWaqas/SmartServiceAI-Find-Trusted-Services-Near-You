"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getServices } from "@/services/servicesApi"; //

export default function FeatureService() {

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
            <section className="popular-container py-5">
                <div className="container">
                    <h3 className="fw-bold mb-4 text-dark-blue">Popular Services</h3>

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
                                                        ? `http://localhost:3000/uploads/services/${service.images[0]}`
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
            </section>
        </div>
    );
}
