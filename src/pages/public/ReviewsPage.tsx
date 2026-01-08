import React from "react";
import "./PublicPages.css";

const ReviewsPage = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">Customer Reviews</h1>

      <div className="card-grid">
        <div className="card">
          <p>"Excellent service and friendly staff."</p>
          <div className="stars">★★★★★</div>
        </div>

        <div className="card">
          <p>"Quick service and reasonable pricing."</p>
          <div className="stars">★★★★☆</div>
        </div>

        <div className="card">
          <p>"Highly recommended car service center."</p>
          <div className="stars">★★★★★</div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;

  