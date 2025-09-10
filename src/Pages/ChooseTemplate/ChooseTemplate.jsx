import React, { useState, useContext, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../../context/ResumeContext";
import axiosInstance from "../../utils/axiosinstance";
import { baseUrl, createResume } from "../../utils/constants";
import GlobalHeader from "../../components/Header/Header";
import fetchTemplates from "./TemplatesApi";
import "./ChooseTemplate.css";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";

const ChooseTemplatePage = () => {
  const { setResumeData } = useContext(ResumeContext);
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const carouselRef = useRef(null);
  const isTransitioning = useRef(false);

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
  }, []);

  useEffect(() => {
    if (templates.length > 0) {
      const initialIndex = templates.length;
      setActiveIndex(initialIndex);
      updateCarousel(initialIndex, false);
    }
  }, [templates]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isTransitioning.current) return;

      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []); 

  const getExtendedTemplates = () => {
    if (templates.length === 0) return [];
    const clonesCount = templates.length;
    return [
      ...templates.slice(-clonesCount),
      ...templates,
      ...templates.slice(0, clonesCount),
    ];
  };

  const extendedTemplates = getExtendedTemplates();

  const updateCarousel = (index, animate = true) => {
    if (!carouselRef.current) return;
    const slideWidth = carouselRef.current.children[0]?.offsetWidth + 10 || 240;
    const visibleTemplates = 5;
    const centerOffset = Math.floor(visibleTemplates / 2);
    const offset = -(index - centerOffset) * slideWidth;

    carouselRef.current.style.transition = animate
      ? "transform 0.5s ease"
      : "none";
    carouselRef.current.style.transform = `translateX(${offset}px)`;
  };

  const handleTransitionEnd = () => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;

    let newIndex = activeIndex;
    const totalRealTemplates = templates.length;

    if (activeIndex < totalRealTemplates) {
      newIndex = activeIndex + totalRealTemplates;
      setActiveIndex(newIndex);
      updateCarousel(newIndex, false);
    } else if (activeIndex >= totalRealTemplates * 2) {
      newIndex = activeIndex - totalRealTemplates;
      setActiveIndex(newIndex);
      updateCarousel(newIndex, false);
    }

    isTransitioning.current = false;
  };

  const handlePrev = () => {
    if (isTransitioning.current) return;
    setActiveIndex((prevIndex) => {
      const newIndex = prevIndex - 1;
      updateCarousel(newIndex, true);
      return newIndex;
    });
  };

  const handleNext = () => {
    if (isTransitioning.current) return;
    setActiveIndex((prevIndex) => {
      const newIndex = prevIndex + 1;
      updateCarousel(newIndex, true);
      return newIndex;
    });
  };

  const handleRightClick = (e) => {
    e.preventDefault(); // Prevent the default context menu
    handleNext(); // Move to the next template on right-click
  };

  const handleSelectTemplate = async (template) => {
    setSelectedTemplate(template.id);
    setResumeData((prevData) => ({
      ...prevData,
      selectedTemplate: template.id,
    }));

    localStorage.setItem("selectedTemplate", template.id);
    try {
      const response = await axiosInstance.post(baseUrl + createResume, {
        template: template.id,
      });

      localStorage.setItem("resumeId", response.data.id);
      setTimeout(() => {
        navigate("/resume-form/cv-heading");
      }, 200);
    } catch (error) {
      console.error("Error saving template:", error);
    }
  };

  const handleSkipTemplate = () => {
    setResumeData((prevData) => ({
      ...prevData,
      selectedTemplate: null,
    }));
    localStorage.removeItem("selectedTemplate");
    navigate("/resume-form/cv-heading");
  };

  return (
    <div className="choose-template-container">
      <GlobalHeader />
      <div className="choose-template-content">
        <div className="choose-template-header">
          <p className="skip-link" onClick={handleSkipTemplate}>
            Choose template later
          </p>
        </div>

        <p className="choose-template-subtitle">
          Choose from templates optimized for GCC countries
        </p>
        <p className="choose-template-subtitle1">
          Each resume template is designed to follow the exact rules you need to{" "}
          <br />
          get hired faster.
        </p>
      </div>

      <div className="custom-carousel-container">
        <button className="carousel-btn prev" onClick={handlePrev}>
          <IoIosArrowBack size={24} />
        </button>
        {loading ? (
          <div className="loading-placeholder">
            <p>Loading templates...</p>
            <div className="skeleton-wrapper">
              {Array(5)
                .fill()
                .map((_, index) => (
                  <div key={index} className="skeleton-card"></div>
                ))}
            </div>
          </div>
        ) : error ? (
          <div className="error-message">
            <p>Error loading templates: {error}</p>
          </div>
        ) : (
          <div
            className="custom-carousel-wrapper"
            ref={carouselRef}
            onTransitionEnd={handleTransitionEnd}
            onContextMenu={handleRightClick}
          >
            {extendedTemplates.map((template, index) => (
              <div
                key={`${template.id}-${index}`}
                className={`template-card ${
                  activeIndex === index ? "active" : ""
                }`}
              >
                <div className="template-overlay">
                  {(activeIndex === index || window.innerWidth <= 768) && (
                    <button
                      className={`Choose_select-button ${
                        selectedTemplate === template.id
                          ? "selected"
                          : "default"
                      }`}
                      onClick={() => handleSelectTemplate(template)}
                    >
                      {selectedTemplate === template.id
                        ? "Selected"
                        : "Use this template"}
                    </button>
                  )}
                </div>
                <p className="template-name">{template.name}</p>
                {/* <p className="user-count">
                  {template.users} users chose this template
                </p> */}
                <div className="template-preview">
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="template-image"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
        <button className="carousel-btn next" onClick={handleNext}>
          <IoIosArrowForward size={24} />
        </button>
      </div>

      <div className="chooseTamplateFooter">
        <p>Privacy Policy | Terms & Conditions | Terms of Use</p>
      </div>
    </div>
  );
};

export default ChooseTemplatePage;
