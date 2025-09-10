import React, { useState, useContext, useEffect } from "react";
import "./Resume_FinalMode.css";
import Sidebartwo from "../Sidebartwo";
import pepleIcon from "../../../IMAGES/people.png";
import briefcase from "../../../IMAGES/briefcase.png";
import graduation from "../../../IMAGES/graduation.png";
import star from "../../../IMAGES/star.png";
import asteroid from "../../../IMAGES/asteroid.png";
import resumeImage from "../../../IMAGES/resume.png";
import { IoMdClose } from "react-icons/io";
import { BsArrowsFullscreen } from "react-icons/bs";
import { FaPen, FaEye, FaBars } from "react-icons/fa";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import { ResumeContext } from "../../../context/ResumeContext";
import ResumeTemplates from "../../Templates/ResumeTemplates";
import languageIcon from "../../../IMAGES/language.png";
import trophy from "../../../IMAGES/trophy.png";
import puzzle from "../../../IMAGES/puzzle.png";
import certificateIcon from "../../../IMAGES/certificate.png";
import linkicon from "../../../IMAGES/link-2.png";
import link from "../../../IMAGES/link.png";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../../../IMAGES/logo/svgtopng/one.png";
import projecticon from "../../../IMAGES/project.png";

function Resumefinal() {
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const navigate = useNavigate();
  const { resumeData, selectedTemplate } = useContext(ResumeContext);
  const [username, setUsername] = useState("Guest");

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setUsername(storedName);
    }
  }, []);

  useEffect(() => {
    console.log("resumeData:", resumeData);
  }, [resumeData]);

  // Define all sections (default and additional) with proper paths
  const allSections = [
    {
      icon: pepleIcon,
      label: "Personal Information",
      key: "personalInfo",
      checkKey: "firstName",
      path: "/resume-form/cv-heading",
    },
    {
      icon: briefcase,
      label: "Work Experience",
      key: "workExperience",
      path: "/resume-form/work-history/summary",
    },
    {
      icon: graduation,
      label: "Education",
      key: "education",
      path: "/resume-form/education/educationsummary",
    },
    {
      icon: star,
      label: "Skills",
      key: "skills",
      path: "/resume-form/skills/skills-add",
    },
    {
      icon: asteroid,
      label: "Summary",
      key: "summary",
      checkKey: "profile",
      path: "/resume-form/professional-summary",
    },
    {
      label: "Languages",
      icon: languageIcon,
      key: "languages",
      path: "/resume-form/finalize/form",
    },
    {
      label: "Projects",
      icon: projecticon,
      key: "projects",
      path: "/resume-form/finalize/form",
    },
    {
      label: "Hobbies & Interest",
      icon: puzzle,
      key: "hobbies",
      path: "/resume-form/finalize/form",
    },
    {
      label: "Awards, Accomplishments, and Honours",
      icon: trophy,
      key: "awards",
      path: "/resume-form/finalize/form",
    },
    {
      label: "Certifications and Licenses",
      icon: certificateIcon,
      key: "certifications",
      path: "/resume-form/finalize/form",
    },
    {
      label: "Websites and Social Links",
      icon: linkicon,
      key: "websites",
      path: "/resume-form/finalize/form",
    },
    {
      label: "Add your own",
      icon: link,
      key: "customSection",
      path: "/resume-form/finalize/form",
    },
  ];

  const hasUserData = (section) => {
    const data = section.checkKey ? resumeData[section.checkKey] : resumeData[section.key];
    if (!data) return false;

    if (["awards", "certifications", "skills"].includes(section.key)) {
      const blocks = data.blocks || [];
      const entityMap = data.entityMap || {};
      return (
        blocks.length > 0 ||
        (Object.keys(entityMap).length > 0 && Object.values(entityMap).some((val) => val && Object.keys(val).length > 0))
      );
    }

    if (Array.isArray(data)) {
      return data.length > 0 && data.some((item) => item && Object.keys(item).length > 0);
    }
    if (typeof data === "object" && data !== null) {
      return Object.keys(data).length > 0 && Object.values(data).some((val) => val !== null && val !== "" && (Array.isArray(val) ? val.length > 0 : true));
    }
    return data && data !== "" && data !== null;
  };

  const filledSections = [
    ...allSections.filter((section) => hasUserData(section)),
    ...(resumeData.customSections && resumeData.customSections.length > 0
      ? resumeData.customSections.map((custom, index) => ({
          label: custom.title || `Custom Section ${index + 1}`,
          icon: link,
          key: `customSection_${index}`,
          path: "/resume-form/finalize/form",
        }))
      : []),
  ];

  const unfilledSections = allSections.filter(
    (section) => !filledSections.some((filled) => filled.key === section.key)
  );

  const toggleSidebar = () => {
    setShowMobileSidebar((prev) => !prev);
  };

  const showCenterContent = () => {
    setShowPreview(false);
  };

  const showPreviewContent = () => {
    setShowPreview(true);
  };

  return (
    <div className="resume-final-overview-container">
      <header className="resume-final-overview-header">
        <div className="resume-final-overview-headertext">
          <img src={logo} alt="Logo" />
          <div className="menu-icon" onClick={toggleSidebar}>
            <FaBars size={24} />
          </div>
        </div>
      </header>

      <div className="resume-final-overview-body-container">
        <div
          className={`resume-final-overview-sidebar ${
            showMobileSidebar ? "open" : ""
          }`}
        >
          <div className="sidebar-close" onClick={toggleSidebar}>
            <IoMdClose size={24} />
          </div>
          <Sidebartwo />
        </div>

        <div
          className={`resume-final-overview-center-content ${
            showPreview ? "hide-on-mobile" : "show-on-mobile"
          }`}
        >
          <p className="resume-final-overview-documentname">document:Name</p>
          <div className="resume-final-overview-section-card">
            {filledSections.map((section, index) => (
              <div
                key={index}
                className="resume-final-overview-section"
                onClick={() => {
                  localStorage.setItem("cameFromFinal", "true");
                  navigate(section.path);
                }}
              >
                <img src={section.icon} alt={section.label} />
                <p>{section.label}</p>
              </div>
            ))}
          </div>

          {unfilledSections.length > 0 && (
            <div className="resume-final-overview-add-section">
              <h3>+ Add New Section</h3>
              <div className="add-section-container">
                {unfilledSections.map((item, index) => (
                  <div
                    key={index}
                    className="add-section-item"
                    onClick={() => {
                      localStorage.setItem("cameFromFinal", "true");
                      navigate(item.path);
                    }}
                  >
                    <img src={item.icon} alt={item.label} />
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <motion.div
          className={`resume-final-overview-preview ${
            showPreview ? "show-on-mobile" : "hide-on-mobile"
          }`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="expand-button" onClick={() => setIsPreviewOpen(true)}>
            <BsArrowsFullscreen size={20} />
            <span>Expanded view</span>
          </div>
          <div className="live-template-preview">
            <ResumeTemplates
              selectedTemplate={selectedTemplate}
              resumeData={resumeData}
            />
          </div>
        </motion.div>

        <div className="mobile-bottom-bar">
          <div
            className={`bottom-bar-button ${!showPreview ? "active" : ""}`}
            onClick={showCenterContent}
          >
            <FaPen size={16} />
            <span>Edit Section</span>
          </div>
          <div
            className={`bottom-bar-button ${showPreview ? "active" : ""}`}
            onClick={showPreviewContent}
          >
            <FaEye size={16} />
            <span>Preview</span>
          </div>
        </div>

        <PreviewModal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          resumeData={resumeData}
        />
      </div>
    </div>
  );
}

export default Resumefinal;