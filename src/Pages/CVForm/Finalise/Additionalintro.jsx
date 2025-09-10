import React, { useState, useContext, useEffect } from "react";
import "./Additionalintro.css";
import languageIcon from "../../../IMAGES/language.png";
import puzzle from "../../../IMAGES/puzzle.png";
import link from "../../../IMAGES/link.png";
import trophy from "../../../IMAGES/trophy.png";
import certificateIcon from "../../../IMAGES/certificate.png";
import linkicon from "../../../IMAGES/link-2.png";
import resumeImage from "../../../IMAGES/landing/cv.jpg";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import { ResumeContext } from "../../../context/ResumeContext";
import { useNavigate, useLocation } from "react-router-dom";
import TemplatePopup from "../ChangeTemplate/Templatepopup";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";
import GoBack from "../../../components/Goback/Goback";


function Additionalintro({ setActiveSection, setActiveSubStep }) {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [isTemplatePopupOpen, setIsTemplatePopupOpen] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showIntro, setShowIntro] = useState(() => {
    const hideIntroTips = localStorage.getItem("hideIntroTips");
    return hideIntroTips !== "true";
  });

  const [cameFromFinal, setCameFromFinal] = useState(
    localStorage.getItem("cameFromFinal") === "true"
  );

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
    const hideIntroTips = localStorage.getItem("hideIntroTips");
    if (hideIntroTips === "true") {
      setActiveSubStep("form");
      navigate("/resume-form/finalize/form");
    }
  }, [setActiveSubStep, navigate]);

  const handleDontShowTips = () => {
    localStorage.setItem("hideIntroTips", "true");
    setShowIntro(false);
    setActiveSubStep("form");
    navigate("/resume-form/finalize/form");
  };

  const handleNext = () => {
    setActiveSubStep("form");
    navigate("/resume-form/finalize/form");
  };

  const handleGoBack = () => {
    const hideIntroTips = localStorage.getItem("hideIntroTips") === "true";
    if (cameFromFinal) {
      localStorage.removeItem("cameFromFinal");
      setActiveSection("final-overview");
      navigate("/resume-final-part");
    } else {
      setActiveSection("professional-summary");
      navigate("/resume-form/professional-summary");
    }
  };

  const handleChangeTemplateClick = () => {
    setIsTemplatePopupOpen(true);
  };

  const handleClosePopupTemplate = () => {
    setIsTemplatePopupOpen(false);
  };

return (
  <>
    {showIntro && (
      <div className="additional-intro-main-container">
        <div className="additional-intro-content-section">
          <div className="additional-intro-left">
             <GoBack
              sectionNumber="6"
              sectionName="Addition Sections"
              onGoBack={handleGoBack}
            />
            <div className="additional-intro-heading">
              <p className="additional-intro-heading-main">
                Last but not least...
              </p>
              <p className="additional-intro-heading-sub">
                Share more about yourself
              </p>
              <p className="additional-intro-sub-title">
                Show your expertise and passion! Here are some popular ones
                included by other candidates.
              </p>
            </div>

            <div className="additional-intro-item-suggestions">
              <div className="additional-intro-item-left">
                <div className="additional-intro-item">
                  <img src={languageIcon} alt="Languages" />
                  <p>Languages</p>
                </div>
                <div className="additional-intro-item">
                  <img src={certificateIcon} alt="Certifications" />
                  <p>Certifications and Licenses</p>
                </div>
                <div className="additional-intro-item">
                  <img src={link} alt="Websites" />
                  <p>Websites and Social Links</p>
                </div>
              </div>
              <div className="additional-intro-item-right">
                <div className="additional-intro-item">
                  <img src={trophy} alt="Awards" />
                  <p>Awards, Accomplishments, and Honours</p>
                </div>
                <div className="additional-intro-item">
                  <img src={puzzle} alt="Hobbies" />
                  <p>Hobbies and interest</p>
                </div>
                <div className="additional-intro-item">
                  <img src={linkicon} alt="References" />
                  <p>References</p>
                </div>
              </div>
            </div>
            <p
              className="Education_noTips"
              onClick={handleDontShowTips}
              style={{ cursor: "pointer" }}
            >
              Don't show me tips anymore {">"}
            </p>
          </div>

          <div className="additional-intro-right">
            {resumeData.selectedTemplate && (
              <img
                src={
                  templates.find((t) => t.id === resumeData.selectedTemplate)
                    ?.thumbnail || resumeImage
                }
                alt="Selected Template"
              />
            )}

            {isTemplatePopupOpen && (
              <TemplatePopup onClose={handleClosePopupTemplate} />
            )}
            <p
              className="change-template-text-additional"
              onClick={handleChangeTemplateClick}
            >
              Change Template
            </p>
          </div>
        </div>

        {/* Buttons for Desktop */}
        <div className="additional-intro-footer">
          <button
            className="preview-btn"
            onClick={() => setIsPreviewOpen(true)}
          >
            Preview
          </button>
          <button className="next-btn" onClick={handleNext}>
            Next: Additional sections
          </button>
        </div>
        {/* Bottom Bar for Mobile */}
         <div className="WorkHistory_bottomBar">
            <button
              className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
              onClick={handleNext}
              type="button"
            >
              Next: Additional sections
            </button>
          </div>
        <PreviewModal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          resumeData={resumeData}
        />
      </div>
    )}
  </>
);
}

export default Additionalintro;