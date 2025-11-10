import React from 'react'

function TestimonialCard ({name, role, message,image}) {
  return (
      <div className="testimonial-card"> 
      <div className="testimonial-header">
      <img src={image} className="testimonial-image"/>
      <div className="testimonial-info"></div>
      <p className="testimonial-message">{message}</p>
      <h3 className="testimonial-name ">{name}</h3>
      <span className="testimonial-role">{role}</span>
</div>
</div>

  )
}

export default TestimonialCard;
