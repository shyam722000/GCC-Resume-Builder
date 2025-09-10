import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { ResumeContext } from "../../context/ResumeContext";
import "./ResumeForm.css";
import Sidebar from "./Sidebar/Sidebar";
import CvHeading from "../CVForm/CvHeading/CvHeading";
import ProfessionalSummary from "./ProfessionalSummary/ProfessionalSummary";
import Education from "./Education/Education";
import WorkHistory from "./WorkHistoryPage/WorkHistory";
import PersonalDetails from "./PersonalDetails/PersonalDetails";
import Skills from "./Skills/Skills";
import Additionalintro from "./Finalise/Additionalintro";
import Additionalform from "./Finalise/Additionalform";

const defaultSubSteps = {
  "work-history": "intro",
  education: "introduction",
  skills: "skills-overview",
  finalize: "new",
};

const sectionOrder = [
  "cv-heading",
  "personal-details",
  "work-history",
  "education",
  "skills",
  "professional-summary",
  "finalize",
];

const initializeCompletionStatus = () => {
  sectionOrder.forEach((section) => {
    if (!localStorage.getItem(`${section}-complete`)) {
      localStorage.setItem(
        `${section}-complete`,
        section === "cv-heading" ? "true" : "false"
      );
    }
  });
};

const hasSectionData = (resumeData, section) => {
  switch (section) {
    case "cv-heading":
      return !!resumeData.firstName?.trim();
    case "personal-details":
      return (
        !!resumeData.dateOfBirth?.trim() ||
        !!resumeData.nationality?.trim() ||
        !!resumeData.maritalStatus?.trim() ||
        !!resumeData.visaStatus?.trim() ||
        !!resumeData.gender?.trim() ||
        !!resumeData.religion?.trim() ||
        !!resumeData.passport?.trim() ||
        !!resumeData.other?.trim()
      );
    case "work-history":
      return resumeData.workExperience?.length > 0;
    case "education":
      return resumeData.education?.length > 0;
    case "skills":
      return resumeData.skills?.blocks?.length > 0;
    case "professional-summary":
      return !!resumeData.profile?.trim();
    case "finalize":
      return (
        resumeData.languages?.length > 0 ||
        resumeData.projects?.length > 0 ||
        resumeData.hobbies?.length > 0 ||
        resumeData.customSections?.length > 0 ||
        resumeData.certifications?.blocks?.length > 0 ||
        resumeData.awards?.blocks?.length > 0
      ); 
    default:
      return false;
  }
};

const ResumeForm = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const navigate = useNavigate();
  const { section, subStep } = useParams();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState(section || "cv-heading");
  const [activeSubStep, setActiveSubStep] = useState(subStep ?? null);

  useEffect(() => {
    initializeCompletionStatus();
  }, []);

  useEffect(() => {
    sectionOrder.forEach((section) => {
      const isComplete = hasSectionData(resumeData, section);
      localStorage.setItem(`${section}-complete`, isComplete.toString());
    });
  }, [resumeData]);

  

  useEffect(() => {
    if (section !== activeSection) setActiveSection(section);
    if (!subStep && defaultSubSteps[section]) {
      setActiveSubStep(defaultSubSteps[section]);
    } else if (subStep !== activeSubStep) {
      setActiveSubStep(subStep);
    }
  }, [section, subStep]);

  useEffect(() => {
    const expectedPath = activeSubStep
      ? `/resume-form/${activeSection}/${activeSubStep}`
      : `/resume-form/${activeSection}`;

    if (location.pathname !== expectedPath) {
      const timeoutId = setTimeout(() => {
        navigate(expectedPath, { replace: true });
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [activeSection, activeSubStep, navigate, location.pathname]);

  const handleSectionNavigation = (nextSection) => {
    setActiveSection(nextSection);
    setActiveSubStep(defaultSubSteps[nextSection] || null);
  };

  return (
    <div className="resume-form-container">
      <div className="left-section">
        <Sidebar activeSection={activeSection} />
      </div>
      <div className="right-section">
        <div className="content-area">
          {activeSection === "cv-heading" && (
            <CvHeading setActiveSection={handleSectionNavigation} />
          )}
          {activeSection === "personal-details" && (
            <PersonalDetails setActiveSection={handleSectionNavigation} />
          )}
          {activeSection === "work-history" && (
            <WorkHistory
              setActiveSection={handleSectionNavigation}
              activeSubStep={activeSubStep}
              setActiveSubStep={setActiveSubStep}
            />
          )}
          {activeSection === "education" && (
            <Education
              setActiveSection={handleSectionNavigation}
              activeSubStep={activeSubStep}
              setActiveSubStep={setActiveSubStep}
            />
          )}
          {activeSection === "skills" && (
            <Skills
              setActiveSection={handleSectionNavigation}
              activeSubStep={activeSubStep}
              setActiveSubStep={setActiveSubStep}
            />
          )}
          {activeSection === "professional-summary" && (
            <ProfessionalSummary setActiveSection={handleSectionNavigation} />
          )}
          {activeSection === "finalize" &&
            (activeSubStep === "new" ? (
              <Additionalintro
                setActiveSection={handleSectionNavigation}
                setActiveSubStep={setActiveSubStep}
              />
            ) : (
              <Additionalform
                setActiveSection={handleSectionNavigation}
                setActiveSubStep={setActiveSubStep}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default ResumeForm;
