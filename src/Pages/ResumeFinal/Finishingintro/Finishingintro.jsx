import { useNavigate } from "react-router-dom";
import React, { useContext, useEffect, useState, useRef } from "react";
import "./Finishingintro.css";
import previewimg from "../../../IMAGES/resume.png";
import resumeImage from "../../../IMAGES/landing/cv.jpg";
import digicert from "../../../IMAGES/digicert.png";
// import { templates } from "../../ResumeTemplateData.JSX";
import { ResumeContext } from "../../../context/ResumeContext";
import GlobalHeader from "../../../components/Header/Header";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";

function Finishingintro() {
  const navigate = useNavigate();
  const { resumeData, setResumeData } = useContext(ResumeContext);

  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleNext = () => {
    navigate("/resume-final-part");
  };

  const handleback = () => {
    navigate("/resume-form/finalize/form");
  };

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
  }, []);
  return (
    <>
      <div className="finishing-intro-container">
      <GlobalHeader />

        <div className="finishing-intro-body">
          <div className="finishing-intro-body-main">
            <div className="finishing-intro-body-left">
              <div className="finishing-intro-body-center">
                <div className="finishing-introgoback" onClick={handleback}>
                {" < Go Back "}
                </div>
                <div className="finishing-intro-title">
                  <p>
                    Your CV is ready!
                    <br /> Time for the finishing <br /> touches.
                  </p>
                </div>
                <div className="finishing-intro-body-left-first-content">
                  <p>
                    Looking good! This resume template is optimized with
                    GCCApply technology to rank higher than other applicants.
                  </p>
                </div>
                <div className="finishing-intro-body-left-second-content">
                  <p>
                    Employers use software to read, filter and rank resumes.
                    GCCApply ‒ available only from GCCResumeBuilder ‒ gives your
                    resume the best chance of getting in front of hiring
                    managers in GCC and:
                  </p>
                </div>
                <div className="finishing-intro-body-left-points">
                  <ul>
                    <li>Get perfect resume readability</li>
                    <li>Stand out from the competition</li>
                    <li>Get more interviews</li>
                  </ul>
                </div>
                <div className="finishing-intro-body-left-footer">
                  <p>Now, let’s finalize your optimized resume!</p>
                </div>
                <div
                  className="finishing-intro-body-left-next-btn-main"
                  onClick={handleNext}
                >
                  <div className="finishing-intro-body-left-next-btn">
                    <p onClick={handleNext}>Let's go</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="finishing-intro-body-right">
              <div className="finishing-intro-body-right-resume">
                {resumeData.selectedTemplate && (
                  <img
                    src={
                      templates.find(
                        (t) => t.id === resumeData.selectedTemplate
                      )?.thumbnail || resumeImage
                    }
                    alt="Selected Template"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="finishing-intro-footer-last">
            <div className="finishing-intro-footer-rights">
              <p>GCCRESUMEBUILDER</p>
            </div>
            <div className="finishing-intro-footer-links">
              <p>TERMS & CONDITIONS</p>
              <div className="vertical-divider"></div>
              <p>PRIVACY POLICY</p>
              <div className="vertical-divider"></div>
              <p>CONTACT US</p>
            </div>
            {/* <div className="finishing-intro-footer-logo">
              <img src={digicert} alt="Digicert Secured" />
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Finishingintro;
