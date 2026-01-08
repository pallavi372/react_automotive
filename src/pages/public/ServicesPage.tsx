import React from "react";
import "./PublicPages.css";

const ServicesPage = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">Our Services</h1>

      <div className="card-grid">
        <div className="card">
          <h3>Oil Change</h3>
          <p>High quality oil change for smooth engine performance.</p>
        </div>

        <div className="card">
          <h3>Car Wash</h3>
          <p>Exterior & interior cleaning with premium products.</p>
        </div>

        <div className="card">
          <h3>Engine Repair</h3>
          <p>Advanced diagnostics and professional engine repair.</p>
        </div>

        <div className="card">
          <h3>Wheel Alignment & Balancing</h3>
          <p>Precise wheel alignment and balancing for better handling and longer tire life.</p>
        </div>

        <div className="card">
          <h3>Battery Check & Replacement</h3>
          <p>Battery health check, charging system inspection, and quick replacement if needed.</p>
        </div>

         <div className="card">
          <h3>Brake Inspection & Repair</h3>
          <p>Brake pad, disc, and fluid inspection to ensure maximum safety and control.</p>
        </div>

        <div className="card">
          <h3>Denting & Painting</h3>
          <p>Professional dent removal and high-quality painting for a flawless finish.</p>
        </div>

      </div>
    </div>
  );
};

export default ServicesPage;

  