import React from 'react'

const Testpreparation = () => {
     const textcontainer=[
        {
            id:"container",
            title:"Why Choose Our Test Prep?",
            items:[
                {
                    icon:"👨‍🏫",
                    title:"Expert Trainers",
                    description:"Learn from certified trainers with 10+ years of experience"
                },
                {
                    icon:"📈",
                    title:"Proven Results",
                    description:"Average student score of 8.0 in IELTS and 85 in PTE"
                },
                {
                    icon:"⏰",
                    title:"Flexible Timings",
                    description:"Morning, afternoon, and weekend batches available"
                },
                {
                    icon:"🏆",
                    title:"Success Guarantee",
                    description:"Free repeat sessions until you achieve your target score"
                },
            ]

        },
               {
                  id:"programs",
                  title:"Our Test Preparation Programs",
                  description:"Comprehensive coaching for all major English proficiency tests",
                  items:[
                    {
                       name:"IELTS",
                       description:"International English Language Testing System. The world's most popular English language test for study, work and migration.",
                       duration:"2 hours 45 minutes",
                       target:"7.0 - 8.5",
                        modules:["Listening", "Reading", "Writing", "Speaking"],
                       features:[
                          "Small batch sizes (max 10 students)",
                           "Expert trainers with 10+ years experience",
                           "Mock tests every week",
                           "Personalized feedback and improvement plans",
                          "Study materials and practice resources",
                           "Speaking practice sessions"
                       ]
                    },
                    {
                       name: "PTE",
                       description: "Pearson Test of English. An English proficiency test widely accepted for study and work abroad.",
                       duration: "3 hours",
                       target: "65 - 85",
                       modules: ["Speaking", "Writing", "Reading", "Listening"],
                    features: [
                       "Small batch sizes (max 10 students)",
                       "Expert trainers with 10+ years experience",
                       "Mock tests every week",
                       "Personalized feedback and improvement plans" ,
                      "Study materials and practice resources",

                    ]
                    },
                    {
                        name: "TOEFL",
                        description: "Test of English as a Foreign Language. Measures English proficiency for academic purposes.",
                        duration: "4 hours",
                        target: "90 - 110",
                         modules: ["Reading", "Listening", "Speaking", "Writing"],
                  features: [
                      "Small batch sizes (max 10 students)",
                      "Expert trainers with 10+ years experience",
                      "Mock tests every week",
                      "Personalized feedback and improvement plans",
                      "Study materials and practice resources",

                  ]
                }
             ]
         }
     ]
 const testData = textcontainer.find((el) => el.id === "programs").items;

  return (
    <div className='test-section'>
      <div className="test-text">
        <div className="page-wrapper">
        <h2>Test Preparation</h2>
        <p>Achieve your target scores with our expert coaching programs</p>
        <ul>
          <li>IELTS</li>
          <li>PTE</li>
          <li>TOEFL</li>
        </ul>
      </div>
     </div>


      {textcontainer.map((container) => (
        <div id={container.id} key={container.id} className='container'>
          <h2 className='container-title'>{container.title}</h2>
          {container.description && (

           <p className="container-description">{container.description}</p>
        )}


          <div className="card-container">
            {container.items.map((item, index) => (
              <div className="card" key={index}>
                {typeof item.icon === "string" ? (
                  <span className="icon">{item.icon}</span>
                ) : (
                  <img src={item.icon} alt={item.title} className="icon" />
                )}
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="all-boxes-container">
        {testData.map((test, index) => (
          <div key={index} className='test-box'>

            {/* left section */}
            <div className="box-section left">
              <h2>{test.name}</h2>
              <p>{test.description}</p>

              <div className="test-meta">
              <p className='meta-item'><span className='icon'>⏱️</span> <strong>Duration:</strong> {test.duration}</p>
              <p className='meta-item'><span className='icon'>🎯</span> <strong>Target Score:</strong> {test.target}</p>
            </div>
            </div>

            {/* center section */}
            <div className="box-section center">
             
              <h3>Test Modules:</h3>
              <div className="modules-container">
                {test.modules.map((mod, i) => (
                  <span key={i} className='module-chip'>{mod}</span>
                ))}
              </div>
            </div>

            {/* right section */}
            <div className="box-section right">
              <h3>Course Features</h3>
              <ul className='feature-list'>
                {test.features.map((feat, i) => (
                  <li key={i} style={{ animationDelay: `${i* 0.5}s`}} className='feature-item'>
                  <span className='checkmark'>✔</span> {feat}
                  </li>
                ))}
              </ul>
              <div className="button-row">
              <button className="enroll-btn">Enroll Now</button>
              <button className="brochure-btn">Download Brochure</button>
            </div>
</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testpreparation;