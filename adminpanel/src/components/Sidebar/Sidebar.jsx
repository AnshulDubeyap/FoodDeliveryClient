import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../../assets/assets";

const Sidebar = ({ sidebarOpen }) => {
  return (
    <div
      className={`border-end bg-white ${sidebarOpen ? "" : "d-none"}`}
      id="sidebar-wrapper"
    >
      <div className="sidebar-heading border-bottom bg-light">
        <img
          src={assets[0]}
          alt="logo"
          height={48}
          width={48}
          className="img-fluid rounded-circle"
        />
        Food Delivery
      </div>
      <div className="list-group list-group-flush">
        <Link
          className="list-group-item list-group-item-action list-group-item-light p-3"
          to="/add"
        >
          <i class="bi bi-plus-circle me-2"></i> Add Cuisine
        </Link>
        <Link
          className="list-group-item list-group-item-action list-group-item-light p-3"
          to="/orders"
        >
          <i class="bi bi-bag-check me-2"></i>
          Orders
        </Link>
        <Link
          className="list-group-item list-group-item-action list-group-item-light p-3"
          to="/list"
        >
          <i class="bi bi-list-stars me-2"></i>
          Food Items
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
