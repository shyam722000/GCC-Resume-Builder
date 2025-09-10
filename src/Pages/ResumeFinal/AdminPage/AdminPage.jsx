import React, { useState, useEffect } from "react";
import "./AdminPage.css";
import Sidebartwo from "../Sidebartwo";
import { IoMdClose } from "react-icons/io";
import { FaBars } from "react-icons/fa";
import logo from "../../../IMAGES/logo/svgtopng/one.png";
import google from "../../../IMAGES/google.png";

function Admin_MyAccount() {
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [username, setUsername] = useState("Guest");

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setUsername(storedName);
    }
  }, []);
    const firstLetter = username ? username.charAt(0).toUpperCase() : "";


  const toggleSidebar = () => {
    setShowMobileSidebar((prev) => !prev);
  };

  return (
    <div className="Admin_myAccount-overview-container">
      <header className="Admin_myAccount-overview-header">
        <div className="Admin_myAccount-overview-headertext">
          <img src={logo} alt="Logo" />
          <div className="menu-icon" onClick={toggleSidebar}>
            <FaBars size={24} />
          </div>
        </div>
      </header>

      <div className="Admin_myAccount-overview-body-container">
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

        <div className="Admin_myAccount-overview-center-content">
          <h2>My Account</h2>

          <div className="Admin_account-settings">
            <div className="Admin_accountsettingtext">
              <p>Account settings</p>
            </div>

            <div className="Admin_account-info">
              <div className="account-avatar">{firstLetter}</div>
              <div className="Admin_account-details">
                <p className="Admin_usernamemain">
                  <span className="Admin_label">Member since:</span>
                  <span className="Admin_value">05/27/2025</span>
                </p>
                <p className="Admin_usernamemain">
                  <span className="Admin_label">Account type:</span>
                  <span className="Admin_value">Premium</span>
                </p>
                <button className="Admin_delete-account">Delete Account</button>
              </div>
            </div>
          </div>

          <div className="Admin_login-settings">
            <p className="Admin_login_name">Login Settings</p>

            <div className="Admin_login-email">
              <p className="Admin_login-emailtext">Email</p>
              <p className="Admin_login-emailvalue">show the logged in mail</p>
            </div>

            <div className="Admin_login-options">
                <p>Login options</p>
              <img
                src={google}
                alt="Google"
                style={{ height: "20px" }}
              />
            </div>

            <div style={{ marginTop: "20px" }}>
              <button className="Admin_create-password">Create Password</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin_MyAccount;
