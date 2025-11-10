import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

import "./App.css";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import TestimonialCard from "./components/TestimonialCard";
import Testimonials from "./pages/Testimonials";
import Testpreparation from "./pages/Testpreparation";



const Home = () => (
    <>
      <Hero />
      <Stats />
      <Services />
      <TestimonialCard/>
      <Testimonials/>
    </>
  );

  const App =() =>{
    return (
    <Router>
      <div className="app-container">
      <Navbar />
      <div className="content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/testpreparation" element={<Testpreparation/>}/>
        <Route path="/about" element={<AboutPage/>} />
        <Route path="/contact" element={<ContactPage/>} />
        
      </Routes>
      </div>
      <Footer/>
      </div>
    </Router>
    );
};

export default App;
