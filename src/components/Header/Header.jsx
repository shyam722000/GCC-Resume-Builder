import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";
import logo from "../../IMAGES/logo/svgtopng/black.png";
import logo1 from "../../IMAGES/logo/svgtopng/one.png";

const GlobalHeader = ({ noBg = false }) => {
  const navigate = useNavigate();

  const handleLandingPage = () => {
    navigate("/");
  };

  return (
    <header className={`GHeader_container ${noBg ? "GHeader_noBg" : ""}`}>
      <img
        src={noBg ? logo : logo1}
        alt="GCCResumeBuilder Logo"
        className="GHeader_logoImg"
      />
      <p
        onClick={handleLandingPage}
        className={`GHeader_homeBtn ${noBg ? "GHeader_darkText" : ""}`}
      >
        Home
      </p>
    </header>
  );
};

export default GlobalHeader;
