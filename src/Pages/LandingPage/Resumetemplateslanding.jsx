import React, { useState, useEffect } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaChevronLeft,
  FaPen,
} from "react-icons/fa";
import "./Resumetemplateslanding.css";
import meter from "../../IMAGES/payment/meter.png";
import { templates } from "../ResumeTemplateData.JSX";
import { useNavigate } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa6";

const Resumetemplateslanding = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNext = () => {
    const visibleCount = isMobile ? 1 : 3;
    if (currentIndex < templates.length - visibleCount) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    } else if (currentIndex < templates.length - 1) {
      setCurrentIndex((prevIndex) => prevIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prevIndex) => prevIndex - 1);
    }
  };

  return (
    <div className="landingpage-resumetemplate-container">
      <div className="landingpage-gcc-text">
        <p>
          Choose from
          <span className="landingpage-highlight">
            <img src={meter} alt="" /> optimized
          </span>
        </p>
        <p> resume templates</p>
      </div>

      <div className="landingpage-description">
        <p>
          Build your resume quickly and effortlessly. GCC Resume Builder
          provides ATS-optimized templates tailored for Gulf job markets,
          helping you land jobs faster. Start by choosing a template
        </p>
      </div>

      <div className="landingpage-resumetemplate-template-container">
        {!isMobile && (
          <>
            <button
              className="landingpage-resumetemplate-nav-button landingpage-resumetemplate-left"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              <FaChevronLeft />
            </button>

            <button
              className="landingpage-resumetemplate-nav-button landingpage-resumetemplate-right"
              onClick={handleNext}
              disabled={currentIndex >= templates.length - 3}
            >
              <FaChevronRight />
            </button>
          </>
        )}

        <div className="landingpage-resumetemplate-flex-container">
          {templates
            .slice(isMobile ? 0 : currentIndex, isMobile ? templates.length : currentIndex + 3)
            .map((template) => (
              <div
                key={template.id}
                className="landingpage-resumetemplate-card"
                onClick={() => navigate("/LoginPage")}
              >
                <div className="landingpage-resumetemplate-card-content">
                  <span className="landingpage-resumetemplate-resume-text">
                    <img src={template.image} alt={template.name} />
                  </span>
                </div>
                <div className="landingpage-resumetemplate-card-textbutton">
                  <button className="landingpage-resumetemplate-edit-button">
                    <FaPen />
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Resumetemplateslanding;