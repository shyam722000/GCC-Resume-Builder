import React from "react";
import { useNavigate } from "react-router-dom";
import "./CVFlowchart.css";
import { FaGlobe, FaUniversity, FaFileAlt, FaDownload, FaSyncAlt } from "react-icons/fa";
import GlobalHeader from "../../components/Header/Header"; 


const CVFlowchart = () => {
  const navigate = useNavigate();

  return (
    <div className="CVFlow_container">
      <GlobalHeader noBg />

      <div className="CVFlow_center">
        <div className="CVFlow_content">
        <h2 className="CVFlow_title">Your optimized CV few steps away</h2>

          <div className="CVFlow_steps">
            <div className="CVFlow_step">
              <div className="CVFlow_icon-container"><FaGlobe className="CVFlow_icon" /></div>
              <h3>Select Your Job Region</h3>
              <p>Choose the region where you are applying for a job (e.g., UAE, Qatar).</p>
            </div>
            <div className="CVFlow_step">
              <div className="CVFlow_icon-container"><FaUniversity className="CVFlow_icon" /></div>
              <h3>Choose a Plan</h3>
              <p>Pick a plan to purchase <strong>AI tokens</strong> for generating tailored CV content.</p>
            </div>
            <div className="CVFlow_step">
              <div className="CVFlow_icon-container"><FaFileAlt className="CVFlow_icon" /></div>
              <h3>Fill Out CV Sections</h3>
              <p>Complete each section of your CV step by step, guided by the platform.</p>
            </div>
            <div className="CVFlow_step">
              <div className="CVFlow_icon-container"><FaDownload className="CVFlow_icon" /></div>
              <h3>Download and Share</h3>
              <p>Once your CV is ready, download it and share it directly with potential employers.</p>
            </div>
            <div className="CVFlow_step">
              <div className="CVFlow_icon-container"><FaSyncAlt className="CVFlow_icon" /></div>
              <h3>Repeat as Needed</h3>
              <p>Use remaining <strong>AI tokens</strong> to create or update other CVs.</p>
            </div>
            <div className="CVFlow_stepbutton">
            <button className="CVFlow_button" onClick={() => navigate("/signup")}>
            Create my CV
          </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default CVFlowchart;
