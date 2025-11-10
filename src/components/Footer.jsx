import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-left">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#About Us">About Us</a></li>
          <li><a href="#Case Studies">Case Studies</a></li>
          <li><a href="#Testimonials">Testimonials</a></li>
        </ul>
      </div>

      <div className="footer-center">
        <h4>Services</h4>
        <ul>
          <li>IELTS Preparation</li>
          <li>PTE Training</li>
          <li>Student Visa</li>
          <li>Migration Services</li>
        </ul>
      </div>

      <div className="footer-right">
        <h4>Contact Us</h4>
        <ul>
          <li>📍 123 Main Street, City</li>
          <li>📞 +1 234 567 890</li>
          <li>✉️ info@example.com</li>
        </ul>
      </div>

<div className="footer-bottom">
      <p>© 2025 EduGlobe Consultancy. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
