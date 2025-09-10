import React, { useState, useContext } from "react";
import "./RegionSelect.css";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GlobalHeader from "../../components/Header/Header";
import { ResumeContext } from "../../context/ResumeContext";

function RegionSelection() {
  const [selectedCountry, setSelectedCountry] = useState("");
  const navigate = useNavigate();
  const { resumeData, setResumeData } = useContext(ResumeContext); // Access ResumeContext

  const handleChange = (event) => {
    setSelectedCountry(event.target.value);
  };

  const handleLandingPage = () => {
    navigate("/");
  };

  const handleContinueClick = (event) => {
    if (!selectedCountry) {
      event.preventDefault();
      toast.warning("Please select a country before continuing!", {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    } else {
      // Save the selected country to ResumeContext
      setResumeData((prevData) => ({
        ...prevData,
        country: selectedCountry,
      }));
    }
  };

  return (
    <>
      <div className="regionpage-main">
        <GlobalHeader noBg />

        <div className="regionpage-base">
          <div className="regionpage-base-sub">
            <div className="regionpage-base-title-and-sub">
              <div className="regionpage-base-title">
                <p>Where are you focusing your job search?</p>
              </div>
              <div className="regionpage-base-sub-title">
                <p>We'll recommend the right templates for your target country.</p>
              </div>
            </div>

            <div className="regionpage-input-main">
              <div className="regionpage-input">
                <select
                  name="gcc-countries"
                  id="gcc-countries"
                  value={selectedCountry}
                  onChange={handleChange}
                >
                  <option value="">Select a Country</option>
                  <option value="Bahrain">Bahrain</option>
                  <option value="Kuwait">Kuwait</option>
                  <option value="Oman">Oman</option>
                  <option value="Qatar">Qatar</option>
                  <option value="Saudi Arabia">Saudi Arabia</option>
                  <option value="UAE">United Arab Emirates</option>
                </select>
              </div>
            </div>

            <div className="regionpage-continew-button-main">
              <Link
                to={selectedCountry ? "/Choose-your-resumeflow" : "#"}
                onClick={handleContinueClick}
              >
                <div className="regionpage-continew-button">
                  <p>Continue</p>
                </div>
              </Link>
            </div>

            <div className="regionpage-footer-main">
              <div className="regionpage-footer">
                <p>TERMS AND CONDITION</p>
                <p>|</p>
                <p>PRIVACY POLICY</p>
                <p>|</p>
                <p>CONTACT US</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" />
    </>
  );
}

export default RegionSelection;