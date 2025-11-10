import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

  return (
    <nav className="navbar">
      <div className="logo">EduGlobe</div>
      <div className="nav-links">
        <Link to="/" onClick={() => window.scrollTo(0, 0)}>
        Home
        </Link>
        <Link to="/testpreparation">Test Preparation</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
