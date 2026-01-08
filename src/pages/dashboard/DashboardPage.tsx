import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./dashboard.css";

const DashboardPage = () => {
  return (
    <>
      {/* TOP NAVBAR (same as public) */}
      <Navbar />

      {/* DASHBOARD LAYOUT */}
      <div className="dashboard-layout">
        {/* Sidebar (optional) */}
        <aside className="dashboard-sidebar">
          <h3>Admin Panel</h3>
          <ul>
            <li>Dashboard</li>
            <li>Cars</li>
            <li>Billing</li>
            <li>Booked Services</li>
          </ul>
        </aside>

        {/* PAGE CONTENT */}
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default DashboardPage;

