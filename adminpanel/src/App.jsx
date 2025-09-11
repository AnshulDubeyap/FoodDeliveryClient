import React from "react";
import { ToastContainer, toast } from "react-toastify";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Menubar from "./components/Menubar/Menubar";
import Sidebar from "./components/Sidebar/Sidebar";
import Orders from "./pages/Orders/Orders";
import AddFood from "./pages/AddFood/AddFood";
import ListFood from "./pages/ListFood/ListFood";

const App = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  return (
    <div className="d-flex" id="wrapper">
      <Sidebar sidebarOpen={sidebarOpen} />

      <div id="page-content-wrapper">
        <Menubar toggleSidebar={toggleSidebar} />
        <ToastContainer />

        <div className="container-fluid">
          <Routes>
            <Route path="/orders" element={<Orders />} />
            <Route path="/add" element={<AddFood />} />
            <Route path="/list" element={<ListFood />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
