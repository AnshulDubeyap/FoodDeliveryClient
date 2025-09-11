import React from "react";
import "./Menubar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

const Menubar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <img
          src={assets.logo}
          alt="logo"
          className="ms-2"
          width={70}
          height={50}
        />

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

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/explore">
                Explore
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            <a className="nav-link position-relative me-3" href="#">
              <i className="bi bi-cart3 fs-4"></i>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                0
              </span>
            </a>

            <button className="btn btn-outline-primary me-2" type="button">
              Login
            </button>

            <button className="btn btn-outline-secondary" type="button">
              Register
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menubar;
