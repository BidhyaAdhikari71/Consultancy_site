import React from "react";

const Services = () => {
  return (
    <section id="services" className="services">
      <h2>Our Services</h2>
      <p className="services-intro">
        We provide end-to-end support for students aspiring to study abroad. 
        From guidance to admissions and visas, we make your journey seamless.
      </p>
      <div className="service-cards">
        <div className="card">
          <span className="icon">🎓</span>
          <h3>Career Guidance</h3>
          <p>Choose the right course & country with expert advice tailored to your goals.</p>
        </div>
        <div className="card">
          <span className="icon">🏫</span>
          <h3>University Admissions</h3>
          <p>We handle your entire university application process efficiently & reliably.</p>
        </div>
        <div className="card">
          <span className="icon">🛂</span>
          <h3>Visa Assistance</h3>
          <p>Get expert support for documentation & visa approval with minimal hassle.</p>
        </div>
        <div className="card">
          <span className="icon">📚</span>
          <h3>Test Preparation</h3>
          <p>Guidance and coaching for IELTS, TOEFL, GRE, and other required exams.</p>
        </div>
        <div className="card">
          <span className="icon">💰</span>
          <h3>Scholarship Assistance</h3>
          <p>Find scholarships & financial aid options to make studying abroad affordable.</p>
        </div>
        <div className="card">
          <span className="icon">🗣️</span>
          <h3>Interview & SOP Guidance</h3>
          <p>Personalized tips for university interviews and Statement of Purpose writing.</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
