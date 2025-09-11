import React from "react";
import Menubar from "./components/MenuBar/Menubar";
import Home from "./pages/Home/Home";
import Explore from "./pages/Explore/Explore";
import Contact from "./pages/Contact/Contact";
import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <div>
      <Menubar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default App;
