import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {
  return (
    <div className="header-banner text-center p-5 rounded-3 mb-4">
      <div className="container py-4">
        <h1 className="fw-semibold mb-3">Order your favorite food from here</h1>
        <p className="text-muted fs-5 mb-4">
          Discover the best food in your city
        </p>
        <Link to="/explore" className="btn btn-outline-primary px-4">
          Explore
        </Link>
      </div>
    </div>
  );
};

export default Header;
