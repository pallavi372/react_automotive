import React from "react";
import "./PublicPages.css";

const PriceListPage = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">Price List</h1>

      <div className="card-grid">
        <div className="card">
          <h3>Oil Change</h3>
          <p className="price">₹999</p>
        </div>

        <div className="card">
          <h3>Car Wash</h3>
          <p className="price">₹499</p>
        </div>

        <div className="card">
          <h3>Engine Repair</h3>
          <p className="price">₹2999+</p>
        </div>

         <div className="card">
          <h3>Wheel Alignment & Balancing</h3>
          <p className="price">₹500 – ₹1,000</p>
        </div>

         <div className="card">
          <h3>Battery Check & Replacement</h3>
          <p className="price">₹1,500 – ₹3,500</p>
        </div>

         <div className="card">
          <h3>Brake Inspection & Repair</h3>
          <p className="price">₹1,000 – ₹5,000</p>
        </div>

         <div className="card">
          <h3>Denting & Painting</h3>
          <p className="price">₹2,000 – ₹12,000+</p>
        </div>
      </div>
    </div>
  );
};

export default PriceListPage;
