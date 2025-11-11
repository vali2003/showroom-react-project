import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Mobiles from "./pages/Mobile";
import ManageProducts from "./components/ManageProducts";
import "bootstrap/dist/css/bootstrap.min.css";
import Login from "./pages/Login";
import Products from "./pages/Prodcuts";
import Bike from "./pages/Bike";
import Auto from "./pages/Auto";
import Dashboard from "./pages/Dashboard";
import Chart from "./components/Chart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import OrderHistory from "./pages/OrderHistory";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Load theme from localStorage
  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedMode);
  }, []);

  // Apply global dark/light mode
  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    document.body.className = darkMode ? "bg-dark text-white" : "bg-light text-dark";
  }, [darkMode]);

  return (
    <div className={darkMode ? "bg-dark text-white min-vh-100" : "bg-light text-dark min-vh-100"}>
      <BrowserRouter>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <div className="p-4">
          <Routes>
            <Route path="/" element={<Login darkMode={darkMode} />} />
            <Route path="/dash" element={<Dashboard darkMode={darkMode} />} />
            <Route path="/product" element={<Products darkMode={darkMode} />} />
            <Route path="/mobile" element={<Mobiles darkMode={darkMode} />} />
            <Route path="/bike" element={<Bike darkMode={darkMode} />} />
            <Route path="/auto" element={<Auto darkMode={darkMode} />} />
            <Route path="/manage-products" element={<ManageProducts darkMode={darkMode} />} />
            <Route path="/chart" element={<Chart darkMode={darkMode} />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            <Route path="/order-history" element={<OrderHistory />} />
          </Routes>
        </div>
      </BrowserRouter>
    </div>
  );
}
