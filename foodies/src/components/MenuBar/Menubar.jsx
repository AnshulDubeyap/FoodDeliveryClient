import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import "./Menubar.css";
import { StoreContext } from "../../context/StoreContext";

const Menubar = () => {
  const navigate = useNavigate();

  const [active, setActive] = useState("home");

  const { quantities, token, setToken, loadCartData } =
    useContext(StoreContext);

  const uniqueQuantities = Object.values(quantities).filter(
    (qyt) => qyt > 0
  ).length;

  const handleLogout = async () => {
    localStorage.removeItem("token");
    setToken("");
    loadCartData("");
    navigate("/");
  };
  return (
    <nav className="navbar navbar-expand-lg bg-light border-bottom">
      <div className="container-fluid">
        {/* Logo */}
        <Link to="/" className="navbar-brand ms-2">
          <img
            src={assets.logo}
            alt="logo"
            width={70}
            height={50}
            className="d-inline-block align-text-top"
          />
        </Link>

        {/* Mobile toggle */}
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

        {/* Menu items */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <Link
                className={active === "home" ? "nav-link fw-bold" : "nav-link"}
                to="/"
                onClick={() => setActive("home")}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={
                  active === "explore" ? "nav-link fw-bold" : "nav-link"
                }
                to="/explore"
                onClick={() => setActive("explore")}
              >
                Explore
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={
                  active === "contact" ? "nav-link fw-bold" : "nav-link"
                }
                to="/contact"
                onClick={() => setActive("contact")}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* Right side actions */}
          <div className="d-flex align-items-center gap-2">
            {/* Cart */}
            <Link to="/cart" className="btn btn-light border position-relative">
              <i className="bi bi-cart3 fs-5 text-muted"></i>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary">
                {uniqueQuantities}
              </span>
            </Link>

            {/* Auth buttons */}
            {!token ? (
              <>
                <Link to="/login" className="btn btn-primary">
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary">
                  Register
                </Link>
              </>
            ) : (
              <div className="dropdown text-end">
                <a
                  href="#"
                  className="d-block line-body-emphasis dropdown-toggle text-decoration-none"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <img
                    src={assets.profile}
                    alt="profile"
                    width="32"
                    height="32"
                    className="rounded-circle"
                  />
                </a>
                <ul className="dropdown-menu dropdown-menu-end text-small cursor-pointer">
                  <li
                    className="dropdown-item"
                    onClick={() => navigate("/myOrders")}
                  >
                    Orders
                  </li>
                  <li className="dropdown-item" onClick={handleLogout}>
                    Sign out
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menubar;
