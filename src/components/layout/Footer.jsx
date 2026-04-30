import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <div>
      <div className="container-fluid bg-primary text-light footer">
        <div className="container py-5 px-lg-5">
          <div className="row g-5">

            {/* Contact / Address */}
            <div className="col-md-6 col-lg-4">
              <p className="section-title text-white h5 mb-4">Contact</p>
              <p>
                <i className="fa fa-map-marker-alt me-3" />
                Dera Ghazi Khan, Pakistan
              </p>
              <p>
                <i className="fa fa-phone-alt me-3" />
                +92 300 0000000
              </p>
              <p>
                <i className="fa fa-envelope me-3" />
                support@smartservices.com
              </p>

              <div className="d-flex pt-2">
                <a className="btn btn-outline-light btn-social" href="#">
                  <i className="fab fa-facebook-f" />
                </a>
                <a className="btn btn-outline-light btn-social" href="#">
                  <i className="fab fa-instagram" />
                </a>
                <a className="btn btn-outline-light btn-social" href="#">
                  <i className="fab fa-linkedin-in" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-md-6 col-lg-4">
              <p className="section-title text-white h5 mb-4">Quick Links</p>

              <Link className="btn btn-link" href="/">Home</Link>
              <Link className="btn btn-link" href="/about-us">About Us</Link>

              {/* Services Dropdown alternative */}
              <Link className="btn btn-link" href="/services">
                Services
              </Link>

              <Link className="btn btn-link" href="/cart">Cart</Link>
              <Link className="btn btn-link" href="/checkout">Checkout</Link>
              <Link className="btn btn-link" href="/myorder">My Orders</Link>
            </div>

            {/* User / Account */}
            <div className="col-md-6 col-lg-4">
              <p className="section-title text-white h5 mb-4">Account</p>

              <Link className="btn btn-link" href="/auth/login">Login</Link>
              <Link className="btn btn-link" href="/auth/signup">Sign Up</Link>

              <Link className="btn btn-link" href="/privacy-policy">
                Privacy Policy
              </Link>
              <Link className="btn btn-link" href="/terms">
                Terms & Conditions
              </Link>
            </div>

          </div>
        </div>

        {/* Bothrefm Bar */}
        <div className="container px-lg-5">
          <div className="copyright">
            <div className="row">

              <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                ©{" "}
                <Link className="border-bothrefm text-white" href="/">
                  Smart Services Marketplace
                </Link>{" "}
                , All Rights Reserved.
              </div>

              <div className="col-md-6 text-center text-md-end">
                <div className="footer-menu">
                  <Link href="/">Home</Link>
                  <Link href="/services">Services</Link>
                  <Link href="/help">Help</Link>
                  <Link href="/faq">FAQs</Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
