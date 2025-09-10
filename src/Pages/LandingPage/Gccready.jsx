import React from "react";
import { useNavigate } from "react-router-dom";

import "./Gccready.css"; 
import meter from "../../IMAGES/payment/meter.png";
import pencil from "../../IMAGES/landing/pencil.png";
import points from "../../IMAGES/landing/points.png";
import gccreadyresume from "../../IMAGES/landing/gccreadyresume.png";
import downloadicon from "../../IMAGES/download.png";
import lopo from "../../IMAGES/Templates/lopo.png";


const GCCReady = () => {
  const navigate = useNavigate();
  const features = [
    {
      title: "ATS-Optimized Resumes That Get Through Filters",
      description:
        "Mastering ATS, recruiter needs, and hiring trends boosts resume success with proper formatting and keywords.",
    },
    {
      title: "Optimized for GCC Job  Portals",

      description:
        "Resume templates built on successful candidates and platform standards boost visibility and hiring chances.",
    },
    {
      title: "Effortless Work Experience Structuring",
      description:
        "We simplify resume building—just answer 5 questions, and AI structures your experience into ATS-friendly bullet points. Need more? Use job-specific phrases or enhance an existing resume with AI.",
    },
    {
      title: "GCC Job Description Trained AI",
      description:
        "Automatically writes a strong, tailored executive summary that aligns with employer expectations.",
    },
    {
      title: "Stand Out with a Professional, Recruiter-Friendly Format",
      description:
        "A well-structured resume maximizes impact with proper formatting, strong descriptions, and a professional layout.",
    },
    {
      title: "Quick, Step-by-Step Resume Creation",
      description:
        "Build your resume fast with our guided, step-by-step process—no complexity, just clicks. Generate a fully optimized resume in minutes.",
    },
  ];

  return (
    <div className="gccready">
      <div className="GCCresumegcc-text">
        <p>
          How We Make Your{" "}
          <span className="GCCresumehighlight-upgrade">
            <img src={pencil} alt="" /> resume
          </span>{" "}
        </p>
        <p> GCC-Ready</p>
      </div>

      {/* Features Grid */}

      <div className="gcc-grid-container">
      <div className="gccready-grid">
        {features.map((feature, index) => (
          <div key={index} className="gccready-card">
            <div>
              <div className="gccready-card-title">
                <p>{feature.title}</p>
              </div>

              <div className="gccready-card-description-main">
                <img src={points} alt="Check" className="check-icon" />
                <p className="gccready-card-description">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>

      <div className="gccready-footer">
        <div className="gccready-left">
          <div className="gccready-left-top">
            <div className="gccready-left-top-content">
              <p>Get Noticed.</p>
              <p>Get Shortlisted.</p>
              <p>Get Hired.</p>
            </div>
            <div className="gccready-left-top-image">
              <img src={lopo} alt="" />
            </div>
          </div>
          <div className="gccready-left-bottom">
            <img src={gccreadyresume} alt="" />
          </div>
        </div>
        <div className="gccready-right">
          <div className="gccready-right-inner">
            <p className="gccready-right-title">GCCCVBUILDER</p>
            <p className="gccready-right-content">
              Start building your GCC optimized resume today and land your dream
              job faster!
            </p>
            <div className="create-resume-btn"
            onClick={() => navigate("/signup")}
            >
              <img src={downloadicon} alt="" />
              <p>Create my resume</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GCCReady;
