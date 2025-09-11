import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

const Sidebar = ({ sidebarOpen }) => {
  return (
    <div
      className={`border-end bg-white vh-100 ${sidebarOpen ? "" : "d-none"}`}
      id="sidebar-wrapper"
    >
      <div className="sidebar-heading border-bottom bg-light d-flex align-items-center p-3">
        <img
          src={assets[0]}
          alt="logo"
          height={48}
          width={48}
          className="img-fluid rounded-circle me-2"
        />
        <span className="fw-bold">Food Delivery</span>
      </div>

      <div className="list-group list-group-flush">
        <Link
          className="list-group-item list-group-item-action list-group-item-light p-3"
          to="/add"
        >
          <i className="bi bi-plus-circle me-2"></i> Add Cuisine
        </Link>

        <Link
          className="list-group-item list-group-item-action list-group-item-light p-3"
          to="/orders"
        >
          <i className="bi bi-bag-check me-2"></i> Orders
        </Link>

        <Link
          className="list-group-item list-group-item-action list-group-item-light p-3"
          to="/list"
        >
          <i className="bi bi-list-stars me-2"></i> Food Items
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
