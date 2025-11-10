import React, { useState, useEffect } from "react";
import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";

const Hero = () => {
  const images = [image1, image2, image3];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="text-section">
          <h1>Study Abroad With Confidence</h1>
          <p className="highlight">
            Explore world-class education in one of the most welcoming countries.
          </p>
          <p>Your trusted consultancy for global education and admissions.</p>
          {/* <p>
            Our consultancy provides personalized guidance for choosing the right courses,
            preparing your application, and securing student visas.
          </p> */}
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

        
        <div className="slideshow-container">
          <img
            id="slide"
            src={images[index]}
            alt="Slideshow"
            width="500"
            height="400"
            loading="lazy"
            opacity="0.5"
            className="slideshow-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
