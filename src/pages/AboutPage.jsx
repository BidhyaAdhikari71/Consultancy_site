import React from "react";
import Icon1 from "../assets/eyeicon.png"
import Icon2 from '../assets/missionicon.png'
import Icon3 from '../assets/diamondicon.png'

const About = () => {
        const aboutContainer=[
          {
            id:"goals",
            items:[
         {
             icon: Icon1,
            title:" Our mission",
            description:"To provide comprehensive, ethical, and personalized consultancy services that enable students and professionals to achieve their Australian education and migration goals with confidence and success.",
         },
         {
            icon: Icon2,
          title:"Our Vision ",
            description:" To be the most trusted and preferred consultancy for Australian education and migration, recognized for our expertise, integrity, and commitment to transforming lives through quality education and successful migration outcomes.",
         },
         {
           icon: Icon3,
          title:"Our Values ",
          description:" To be the most trusted and preferred consultancy for Australian education and migration, recognized for our expertise, integrity, and commitment to transforming lives through quality education and successful migration outcomes.",
         
         }
            ]
           
          },
          {
            id:"values",
            title:"Our Core Value ",
            items:[
          {
            icon:" 💡",
            title:" Integrity",
            description:"We uphold honesty and transparency in all our guidance and processes, ensuring students and families can trust our advice and support. "
          },
          {
            icon:" 🏆",
            title:"Excellence ",
            description:" We strive for the highest standards in our services, from counseling to university applications, delivering consistent quality and results."
          },
          {
            icon:" ⏱️",
            title:" Reliability",
            description:"You can depend on us to provide accurate information, timely support, and consistent follow-through at every step."
          },
          {
            icon:" 🚀",
            title:"Innovation ",
            description:" We embrace modern tools, insights, and strategies to provide forward-thinking solutions that make studying abroad easier and more effective."
          }
        ]
      }
     ];

     console.log(aboutContainer)
     return(
      <section id="about" className="about">
      <div className="about-text">
        <h2>About EduGlobe</h2>
        <p>
          One of Nepal’s most trusted educational consultancies, helping students achieve their global dreams.  
          We specialize in test preparation for <strong>IELTS, PTE, SAT, TOEFL, GRE</strong> and provide accurate guidance for studying in countries.
        </p>
        <p>
          Our mission is to offer honest counseling, career-focused study plans, and world-class test preparation to shape students' academic futures. With certified instructors, personalized study plans, and up-to-date visa & university information, we stand as a reliable bridge between students and international education opportunities.
        </p>
        </div>

           {aboutContainer.map((val,idx)=>{
            return ( 
            <div key={idx} id={val.id} >

            {val.title && (
            <div className="section-header">
            <h3 className="section-title">{val.title}</h3>
            </div>
            )}
              
          <div className={`${val.id}-container`}>
              {val.items.map((item, index) => (
        <div key={index} className="item-card">
          
          {typeof item.icon === "string" && !item.icon.endsWith(".png") ? (
            <span className="icon">{item.icon}</span>
          ) : (
          <img src={item.icon} alt={item.title} className="icon"/>
          )}
          <h4>{item.title}</h4>
          <p>{item.description}</p>
           </div>
          ))}
          </div>
          </div>
            )
})}

            <div className="story">
             <h2>Our Story</h2>
             <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quisquam odit animi voluptates eos quae enim excepturi vero repellendus porro aliquam ex asperiores corporis laborum optio, labore explicabo dolore unde consequuntur. Voluptates corporis nobis non veritatis, quam nisi, ratione soluta at aliquam ipsa iusto dolorum aperiam, neque reiciendis corrupti numquam dignissimos maiores eius. Deleniti debitis eos error perspiciatis corporis, sequi explicabo voluptates ipsam omnis. Quo optio eos aperiam exercitationem assumenda, et veritatis molestias sequi hic, suscipit illo provident nesciunt placeat distinctio neque consequuntur nam. Placeat quo ut odio vel distinctio, incidunt asperiores modi cupiditate soluta corrupti quas, sunt dolor cumque! Recusandae, quam hic voluptate optio laborum itaque consectetur dolore alias deserunt, exercitationem est nemo adipisci vitae aperiam possimus modi earum. Facilis, similique fuga animi repellendus corporis consequatur laborum, expedita minus soluta sint sed, adipisci excepturi. Exercitationem maiores expedita voluptatibus aliquam voluptas error fugiat esse similique nulla vitae, earum quisquam quos cum tenetur omnis voluptatum sequi. Enim debitis mollitia labore aliquam ab molestiae obcaecati, vel dolore velit? Repudiandae non molestiae explicabo qui? Porro, delectus mollitia? Iure iste laudantium itaque aliquid dicta in expedita cupiditate pariatur quaerat quasi non ea nobis consequatur, saepe incidunt accusantium possimus quidem cum sequi optio culpa harum. Eius!</p>
            </div>

             <div className="team">
                      <h2>Our Team</h2>
                      <div className="team-number">
                        <div className="number">
                        <h2>25+</h2>
                        <p>Team Members</p>
                        </div>
                        <div className="number">
                        <h2>10+</h2>
                        <p>Team Members</p>
                        </div>

                        <div className="number">
                        <h2>10+</h2>
                        <p>Team Members</p>
                        </div>

                        <div className="number">
                        <h2>10+</h2>
                        <p>Team Members</p>
                      </div>

                     
                     </div>

                    
                  </div>
           
    </section>


  );
};

export default About;



