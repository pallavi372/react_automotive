import React from "react";
import "./PublicPages.css";

const HomePage = () => {
  return (
    <>
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-content">
          <h1>Car Service Center</h1>

          <p>
            Reliable car servicing, expert mechanics, transparent pricing
            and fast service for your vehicle.
          </p>

          <a href="/services" className="hero-btn">
            Explore Services
          </a>
        </div>
      </div>

      {/* Content Section */}
      <div className="page-container">
        <h2 className="page-title">Why Choose Us?</h2>

        <p className="page-description">
          We provide high-quality car servicing using modern equipment
          and certified professionals to keep your car running smoothly.
        </p>
      </div>
    </>
  );
};

export default HomePage;

