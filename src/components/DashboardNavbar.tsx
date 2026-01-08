import React from "react";
import { Link } from "react-router-dom";
import "./DashboardNavbar.css";

const DashboardNavbar = () => {
  return (
    <nav className="dashboard-navbar">
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/dashboard/billing">Billing</Link>
      <Link to="/dashboard/cars">Cars</Link>
      <Link to="/dashboard/booked-services">Booked Services</Link> 
      <Link to="/login">Logout</Link>
    </nav>
  );
};

export default DashboardNavbar;


