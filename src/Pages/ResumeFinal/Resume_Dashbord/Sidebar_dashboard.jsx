import React, { useState, useEffect } from "react";
import "./Sidebar_dashboard.css";
import { useNavigate, NavLink } from "react-router-dom";
import { MdDashboard } from "react-icons/md";

function Sidebar_dashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const navigate = useNavigate();
  const [username, setUsername] = useState("Guest");

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setUsername(storedName);
    }
  }, []);

  const firstLetter = username ? username.charAt(0).toUpperCase() : "";

  const handleNavigation = (section, path) => {
    setActiveSection(section);
    navigate(path);
  };

  return (
    <div className="side-bar-second-main">
      <div className="side-bar-second-main-top-section">
        <div className="side-bar-second-main-username-main">
          <div className="side-bar-second-main-username-firstletter">
            <p>{firstLetter}</p>
          </div>
          <div className="side-bar-second-main-full-name">
            <p>{username}</p>
          </div>
        </div>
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
    </div>
  );
}

export default Sidebar_dashboard;