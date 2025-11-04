import React, { useState } from "react";

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">EduGlobe</div>
      <div className="nav-links">
        <a href="#home">Home</a>

        <div
          className="dropdown"
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
          <button className="dropbtn">
            Test Preparation ▾
          </button>
          {dropdownOpen && (
            <div className="dropdown-content">
              <a href="#ielts">IELTS</a>
              <a href="#pte">PTE</a>
              <a href="#sat">SAT</a>
            </div>
          )}
        </div>

        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;

