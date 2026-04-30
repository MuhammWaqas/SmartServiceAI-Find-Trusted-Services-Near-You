"use client";

import Link from "next/link";

export default function AboutSection() {
    return (
        <div>
            <div className="container-xxl py-5">
                <div className="container py-5 px-lg-5">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6 wow fadeInUp" data-wow-delay="0.1s">
                            <p className="section-title text-secondary">
                                About Us
                                <span />
                            </p>
                            <h1 className="mb-3">
                               Who We Are ?
                            </h1>
                            <p className="mb-4">
                                Our AI-based smart services marketplace is designed to simplify how you find and hire professionals. By leveraging intelligent algorithms, we match you with the most relevant and trusted service providers in seconds — saving time, reducing effort, and ensuring quality every step of the way.
                            </p>
                            <Link
                                href="/about-us"
                                className="btn btn-primary py-sm-3 px-sm-5 rounded-pill mt-3"
                            >
                                Read More
                            </Link>
                        </div>
                        <div className="col-lg-6">
                            <img
                                className="img-fluid wow zoomIn"
                                data-wow-delay="0.5s"
                                src="img/about.png"
                            />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
