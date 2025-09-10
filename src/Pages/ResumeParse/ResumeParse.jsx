import React from "react";
import "./ResumeParse.css";
import resume from "../../IMAGES/resume.png";
import parsing from "../../IMAGES/Animation.gif";
import { useNavigate } from "react-router-dom";
import GlobalHeader from "../../components/Header/Header";

const ResumeParse = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate("/ChooseTemplate");
  };

  return (
    <div className="resume-parse-maindiv">
      <GlobalHeader noBg />
      {/* Main Content Section */}
      <div className="resume-parsebelowmainsection">
        <div className="ResumeParse_container">
          <div className="ResumeParse_content">
            <div className="ResumeParse_title-wrapper">
              <img
                src={parsing}
                alt="Loading Icon"
                className="ResumeParse_icon"
              />
              <h1 className="ResumeParse_title">
                Your Resume is on the Way...
              </h1>
            </div>
            <p className="ResumeParse_description">
              Hang tight! We're currently uploading your resume, organizing your
              information, and applying your template.
            </p>

            
            <div className="ResumeParse_steps">
              <div className="ResumeParse_steps-header">
                <span className="ResumeParse_step-number">1</span>
                <p> Review Each section and make updates as needed</p>
              </div>
              <div className="ResumeParse_steps-header">
                {" "}
                <span className="ResumeParse_step-number">2</span>
                <p>
                  {" "}
                  Leverage pre-written content, designed to pass through
                  screening software
                </p>
              </div>
              <div className="ResumeParse_steps-header">
                {" "}
                <span className="ResumeParse_step-number">3</span>
                <p> Download, print, and apply!</p>
              </div>
            </div>
            <button
              className="ResumeParse_continue-button"
              onClick={handleContinue}
            >
              Continue
            </button>
          </div>
          <div className="ResumeParse_preview">
            <img
              src={resume}
              alt="Resume Preview"
              className="ResumeParse_image"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeParse;
