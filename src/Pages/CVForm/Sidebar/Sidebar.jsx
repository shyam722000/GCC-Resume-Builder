import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoClose } from "react-icons/io5"; // Import the close icon from react-icons
import "./Sidebar.css";
import Logout from "../../../utils/Logout";
import logo from "../../../IMAGES/logo/svgtopng/one.png";

const Sidebar = ({ activeSection }) => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const steps = [
    { name: "CV Heading", route: "cv-heading", icon: "fa-id-badge" },
    { name: "Work History", route: "work-history/intro", icon: "fa-briefcase" },
    { name: "Education", route: "education/educationsummary", icon: "fa-graduation-cap" },
    { name: "Skills", route: "skills", icon: "fa-tools" },
    {
      name: "Professional Summary",
      route: "professional-summary",
      icon: "fa-align-left",
    },
    { name: "Finalise", route: "finalize/new", icon: "fa-check" },
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const activeStep = steps.find(
    (step) => step.route.split("/")[0] === activeSection
  );

  const isSectionNavigable = (section) => {
    const sectionKey = section.split("/")[0];
    return (
      localStorage.getItem(`${sectionKey}-complete`) === "true" ||
      sectionKey === activeSection
    );
  };

  const getNavigationRoute = (step) => {
    const sectionKey = step.route.split("/")[0];
    if (sectionKey === "work-history") {
      const hideIntroTips = localStorage.getItem("hideIntroTips") === "true";
      const isCompleted = localStorage.getItem("work-history-complete") === "true";

      if (hideIntroTips) {
        return isCompleted ? `/resume-form/work-history/summary` : `/resume-form/work-history/form`;
      }
      return `/resume-form/work-history/intro`;
    }
    return `/resume-form/${step.route}`;
  };

  const handleLogoClick = () => {
    setShowPopup(true);
  };

  const handleConfirmNavigation = () => {
    setShowPopup(false);
    navigate("/");
  };

  const handleCancelNavigation = () => {
    setShowPopup(false);
  };

  const handleOverlayClick = (e) => {
    // Close the popup if the click is on the overlay (not the popup content)
    if (e.target.classList.contains("Form_popup-overlay")) {
      setShowPopup(false);
    }
  };

  if (isMobile) {
    return (
      <div className="Form_sidebar-mobile">
        <img src={logo} alt="" className="formsidebarlogo" onClick={handleLogoClick} />
        {activeStep && (
          <div
            className="Form_sidebar-item Form_active"
            onClick={() =>
              isSectionNavigable(activeStep.route) &&
              navigate(getNavigationRoute(activeStep))
            }
          >
            <span className="Form_step-number">
              {steps.indexOf(activeStep) + 1}
            </span>
            {activeStep.name}
          </div>
        )}
        {showPopup && (
          <div className="Form_popup-overlay" onClick={handleOverlayClick}>
            <div className="Form_popup">
              <div className="Form_popup-header">
                <h3>Are you sure?</h3>
                <button className="Form_popup-close" onClick={handleCancelNavigation}>
                  <IoClose />
                </button>
              </div>
              <p>Do you want to proceed to the dashboard?</p>
              <div className="Form_popup-buttons">
                <button className="Form_popup-cancel" onClick={handleCancelNavigation}>
                  Cancel
                </button>
                <button className="Form_popup-confirm" onClick={handleConfirmNavigation}>
                  Yes, go to dashboard
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="Form_sidebar">
      <div className="Form_sidebar-topmenu">
        <img src={logo} alt="" className="formsidebarlogo" onClick={handleLogoClick} />
        <div className="Form_sidebar-menu">
          {steps.map((step, index) => (
            <p
              key={index}
              className={`Form_sidebar-item ${
                activeSection === step.route.split("/")[0] ? "Form_active" : ""
              } ${!isSectionNavigable(step.route) ? "Form_disabled" : ""}`}
              onClick={() =>
                isSectionNavigable(step.route) && navigate(getNavigationRoute(step))
              }
              style={{
                cursor: isSectionNavigable(step.route) ? "pointer" : "not-allowed",
              }}
            >
              <span className="Form_step-number">{index + 1}</span>
              {step.name}
            </p>
          ))}
        </div>
      </div>
      <div className="Form_sidebar-footer">
        <a href="/">Terms & Conditions</a>
        <a href="/">Privacy Policy</a>
        <a href="#">Contact Us</a>
        {/* <p>© 2025, Bold Limited.</p> */}
      </div>
      {showPopup && (
        <div className="Form_popup-overlay" onClick={handleOverlayClick}>
          <div className="Form_popup">
            <div className="Form_popup-header">
              <h3>Are you sure?</h3>
              <button className="Form_popup-close" onClick={handleCancelNavigation}>
                <IoClose />
              </button>
            </div>
            <p>Do you want to proceed to the dashboard?</p>
            <div className="Form_popup-buttons">
              <button className="Form_popup-cancel" onClick={handleCancelNavigation}>
                Cancel
              </button>
              <button className="Form_popup-confirm" onClick={handleConfirmNavigation}>
                Yes, go to dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;