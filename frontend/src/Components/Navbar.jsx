import React from "react";
import "../App.css";
import pic from '../assets/Logo.jpg';


export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-red shadow-sm">
        <div className="container">
          {/* Brand Logo */}
          <a className="navbar-brand d-flex align-items-center" href="/">
            <img
              src={pic}
              alt="EasyBloodShare Logo"
              style={{ width: "40px", marginRight: "10px" }}
            />
            <span className="fs-4 fw-bold text-white">EasyBloodShare</span>
          </a>

          {/* Toggle Button for Mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link fw-bold fs-5" href="/">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-bold fs-5" href="/about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link fw-bold fs-5" href="/contact">
                  Contact
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link fw-bold fs-5"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Services
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item fw-bold" href="/donor">
                      Donor
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item fw-bold" href="/needblood">
                      Need Blood
                    </a>
                  </li>
                </ul>
              </li>
            </ul>

            {/* Right Side Links */}
            <ul className="navbar-nav">
              <li className="nav-item">
                <a
                  className="nav-link fw-bold btn btn-outline-light me-2 fs-5"
                  href="/login"
                >
                  Login
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link fw-bold btn btn-danger text-white fs-5"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Register
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a
                      className="dropdown-item fw-bold"
                      href="/registerDonor"
                    >
                      Register as Donor
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item fw-bold"
                      href="/registerAcceptor"
                    >
                      Register as Acceptor
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
