import React from "react";
import GirlImage from "../assets/studentpic.jpg";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="text-section">
          <h1>Study Abroad With Confidence</h1>
          <p className="highlight">
            Explore world-class education in one of the most welcoming countries.
          </p>
          <p>Your trusted consultancy for global education and admissions.</p>
          <p>
            Our consultancy provides personalized guidance for choosing the right courses,
            preparing your application, and securing student visas, making your study abroad
            journey smooth and stress-free.
          </p>
          <div className="hero-buttons">
            <button
              className="hero-btn"
              onClick={() =>
                document.getElementById("services").scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore Services
            </button>
            <button
              className="hero-btn-outline"
              onClick={() =>
                document.getElementById("contact").scrollIntoView({ behavior: "smooth" })
              }
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="image-section">
          <img src={GirlImage} alt="Girl Student" className="girl-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
