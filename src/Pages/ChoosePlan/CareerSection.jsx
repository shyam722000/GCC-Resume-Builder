import React from "react";
import "./CareerSection.css";
import { Link } from "react-router-dom";
import note from "../../IMAGES/payment/note.png";
import vector from "../../IMAGES/payment/vector.png";


const CareerSection = () => {
  return (
    <div className="career-section-main">

    <div className="career-section">
        
      <div className="career-content">
      <div className="career-text-header">
      <h2>Let’s build your</h2> 
     <p> career together</p>
      </div>
        <Link to="/pricing" className="career-button">
          Pricing Plans
        </Link>
      </div>
      <div className="career-iconleft">
        <img src={vector} alt="note"/>
      </div>
      <div className="career-icon">
        <img src={note} alt="note"/>
      </div>
    
    </div>
    </div>
  );
};

export default CareerSection;
