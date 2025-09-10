import React from "react";
import "./GCCPlatforms.css";
import { useNavigate } from "react-router-dom";
import gccPlatformsImage from "../../IMAGES/payment/Group 63.png"; 
import meter from "../../IMAGES/payment/meter.png";
import download from "../../IMAGES/payment/download.png";

function GCCPlatforms() {
  const navigate = useNavigate();
  return (
    <section className="Section3_gcc-platforms">
      <div className="Section3_gcc-container">
        <div className="Section3_gcc-text">
          <p>
            The best <span className="Section3_highlight">
              <img src={meter} alt="" /> resume
            </span> maker
          </p>
          <p> for Middle East jobs</p>
        </div>
        <div className="Section3_gcc-content">
          <div className="Section3_gcc-left">
            <div className="Section3_gcc-left-text">
              <p>Optimized</p>
              <div className="Section3_gcc-left-text-second">
              <p>for GCC</p>
              <p>platform</p>
              </div>
            
            </div>
            <button
              className="Section3_gcc-btn-choose"
              onClick={() => navigate("/signup")}
            >
              <img src={download} alt="" /> Create my resume
            </button>
          </div>
          <div className="Section3_gcc-right">
            <img src={gccPlatformsImage} alt="GCC Job Platforms" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default GCCPlatforms;