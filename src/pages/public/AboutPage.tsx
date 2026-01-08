import React from "react";
import "./PublicPages.css";

import "./AboutPage.css";

const AboutPage = () => {
  return (
    <div className="about-container">
      <div className="about-card">
        <h1>About Us</h1>
        <p>
          We are a professional car service center dedicated to providing reliable
          vehicle maintenance and repair solutions. From routine check-ups like
          oil changes, fluid top-ups, and tire pressure checks to advanced
          diagnostics, denting, painting, and specialized part replacements —
          we handle it all with precision and care.
        </p>

        <p>
          Our modern service approach includes convenient features such as
          digital booking, doorstep pickup and drop, and multi-brand servicing
          for various car makes and models.
        </p>

        <p className="highlight">
          Our mission is to ensure your vehicle’s safety, performance, and
          long-term reliability.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;

