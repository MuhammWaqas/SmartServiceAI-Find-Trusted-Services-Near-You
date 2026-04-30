import React from 'react'

export default function HeroSection() {
    return (
        <div>
            <div className="container-xxl bg-primary hero-header">
                <div className="container px-lg-5">
                    <div className="row g-5 align-items-end">
                        <div className="col-lg-6 text-center text-lg-start">
                            <h1 className="text-white mb-4 animated slideInDown">
                                Find Trusted Services Near You
                            </h1>
                            <p className="text-white pb-3 animated slideInDown">
                                Our AI finds the best home and professional services near you saving your time with trusted, data-driven recommendations.
                            </p>
                            {/* <a
                                href=""
                                className="btn btn-secondary py-sm-3 px-sm-5 rounded-pill me-3 animated slideInLeft"
                            >
                                Read More
                            </a> */}
                            <div className="search-box p-2 bg-white rounded-pill shadow-lg d-flex align-items-center mx-auto mx-lg-0"  style={{ maxWidth: "500px" }}>
                                <span className="ps-3 text-muted"><i className="bi bi-search"></i></span>
                                <input type="text" className="form-control border-0 shadow-none" placeholder="Search services e.g. Electrician" />
                                <button className="btn btn-orange rounded-pill px-4 py-2 fw-bold text-white">Search</button>
                            </div>
                            {/* <a
                                href=""
                                className="btn btn-light py-sm-3 px-sm-5 rounded-pill animated slideInRight"
                            >
                                Contact Us
                            </a> */}
                        </div>
                        <div className="col-lg-6 text-center text-lg-start">
                            <img className="img-fluid animated zoomIn" src="img/hero.png" alt="" />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
