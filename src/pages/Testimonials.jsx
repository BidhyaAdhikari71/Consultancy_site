import React from 'react'
import Image from "../assets/profile1.jpeg";

const testimonials =[
{
    name: "John Doe",
    role: "Founder, StartupX",
    message:
      "Their consultancy service helped our business grow faster than expected!",
    image: Image
  },
  {
    name: "Sarah Lee",
    role: "HR Manager, TechCorp",
    message:
      "Very professional and result-oriented approach. Highly recommended!",
    image: Image
  },
  {
    name: "Michael Smith",
    role: "CEO, BuildIt",
    message:
      "Their strategy saved us time, money, and effort during critical decisions.",
    image: Image
  },
   {
    name: " Smith lee",
    role: "CEO, BuildIt",
    message:
      "Their strategy saved us time, money, and effort during critical decisions.",
    image: Image
  }

];

function Testimonials(){
    return(
        <section className="testimonials-section">
        <h2 className="testimonials-title">What Our Clients Say</h2>
        <div className="testimonials-container">
            {testimonials.map((item ,index)=>(
            <div className="Testimonial-Card" key={index}>
            <div className="testimonial-header">
              <div className="image-wrapper">
              <img src={item.image} alt={item.name} className="testimonial-image" />
              </div>
              <div className="testimonial-info">
                <h3>{item.name}</h3>
                <p className="testimonial-role">{item.role}</p>
           </div> 
           </div>
           <p className="testimonial-message">"{item.message}"</p>

          </div>

            ))}
        </div>
        </section>
    )
}

export default Testimonials;
