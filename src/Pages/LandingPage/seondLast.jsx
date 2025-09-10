import React from "react";
import "./secondLast.css";
import { Link } from "react-router-dom";
import note from "../../IMAGES/payment/note.png";
import vector from "../../IMAGES/payment/vector.png";


const SecondCareerSection = () => {
  return (
    <div className="seond-career-section-main">

    <div className="seond-career-section">
        
      <div className="seond-career-content">
      <div className="seond-career-text-header">
      <h2>Let’s build your</h2> 
     <p> career together</p>
      </div>
        <Link to="/signup" className="seond-career-button">
          Create my resume
        </Link>
      </div>
      <div className="seond-career-iconleft">
        <img src={vector} alt="note"/>
      </div>
      <div className="seond-career-icon">
        <img src={note} alt="note"/>
      </div>
    
    </div>
    </div>
  );
};

export default SecondCareerSection;
