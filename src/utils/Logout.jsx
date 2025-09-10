// Logout.js
import React from "react";
import { FaSignOutAlt } from "react-icons/fa";
import "./logout.css"
import { useNavigate } from "react-router-dom";

const Logout = ({ className = "mainlogout-button " }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear localStorage items
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("is_paid");
    localStorage.removeItem("payment_plan");

    sessionStorage.removeItem("hasWorkHistoryIntroBeenShown");

    // localStorage.clear();
    // sessionStorage.clear();

    navigate("/LoginPage");
  };

  return (
    <button onClick={handleLogout} className={className}>
    Logout
  </button>
  );
};

export default Logout;