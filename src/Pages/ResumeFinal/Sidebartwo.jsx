import React, { useState, useEffect, useContext, useRef } from "react";
import "./Sidebartwo.css";
import { useNavigate, NavLink } from "react-router-dom";
import { MdDashboard } from "react-icons/md";
import { ResumeContext } from "../../context/ResumeContext";

function Sidebartwo() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const navigate = useNavigate();
  const { resumeData } = useContext(ResumeContext);
  const [username, setUsername] = useState("Guest");
  const fullNameRef = useRef(null); // Ref to position the popup
  const popupRef = useRef(null); // Ref for the popup menu

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setUsername(storedName);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isPopupOpen &&
        popupRef.current &&
        !popupRef.current.contains(event.target) &&
        !fullNameRef.current.contains(event.target)
      ) {
        setIsPopupOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isPopupOpen]);

  const firstLetter = username ? username.charAt(0).toUpperCase() : "";

  const handleNavigation = (section, path) => {
    setActiveSection(section);
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("is_paid");
    localStorage.removeItem("payment_plan");
    sessionStorage.removeItem("hasWorkHistoryIntroBeenShown");
    navigate("/LoginPage");
  };

  const handleFullNameClick = (e) => {
    e.preventDefault();
    setIsPopupOpen(!isPopupOpen);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };
    const handleMyAccountClick = () => {
    navigate("/admin/user-plans");
  };

  return (
    <div className="side-bar-second-main">
      <div className="side-bar-second-main-top-section">
        <div className="side-bar-second-main-username-main">
          <div className="side-bar-second-main-username-firstletter">
            <p>{firstLetter}</p>
          </div>
          <div
            className="side-bar-second-main-full-name"
            ref={fullNameRef}
            onClick={handleFullNameClick}
          >
            <p className="account-title">My Account</p>
            <p className="username-label">{username}</p>
          </div>
        </div>
        {isPopupOpen && (
          <div
            className="AdminPopup_menu"
            ref={popupRef}
            style={{
              position: "absolute",
              top: fullNameRef.current
                ? fullNameRef.current.getBoundingClientRect().bottom + 5
                : "auto",
              left: fullNameRef.current
                ? fullNameRef.current.getBoundingClientRect().left
                : "auto",
            }}
          >
            <ul>
              <li onClick={handleMyAccountClick}>My Account</li>
              
              <li style={{ color: "red" }} onClick={handleLogout}>Log Out</li>
              <li onClick={handleClosePopup}>Close</li>
            </ul>
          </div>
        )}
        <div className="side-bar-second-sections-main">
          <NavLink
            to="/resume-dashboard"
            className={({ isActive }) =>
              `side-bar-second-section ${isActive ? "active" : ""}`
            }
            onClick={() => handleNavigation("dashboard", "/resume-dashboard")}
          >
            <div className="side-bar-second-section-icon">
              <MdDashboard className="dashboard-icon" />
            </div>
            <div className="side-bar-second-section-name">
              <p>Dashboard</p>
            </div>
          </NavLink>
          <NavLink
            to="/resume-final-part"
            className={({ isActive }) =>
              `side-bar-second-section ${isActive ? "active" : ""}`
            }
            onClick={() => handleNavigation("edit-sections", "/resume-final-part")}
          >
            <div className="side-bar-second-section-name">
              <p>Edit Sections</p>
            </div>
          </NavLink>
          <NavLink
            to="/resume-final-design"
            className={({ isActive }) =>
              `side-bar-second-section ${isActive ? "active" : ""}`
            }
            onClick={() => handleNavigation("edit-design", "/resume-final-design")}
          >
            <div className="side-bar-second-section-name">
              <p>Edit Design</p>
            </div>
          </NavLink>
        </div>
      </div>
      <div className="side-bar-second-bottom-section">
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebartwo;