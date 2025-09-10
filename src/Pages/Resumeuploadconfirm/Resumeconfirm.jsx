import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../components/layout/Header";
import resumeIcon from "../../IMAGES/resumeIcon.png";
import "./Resumeconfirm.css";

function Resumeconfirm() {
  const location = useLocation();
  const navigate = useNavigate();
  const file = location.state?.file;

  const handleBack = () => navigate("/upload-resume");
  const handleContinue = () => navigate("/resume-editor", { state: { file } });

  return (
    <>
      <div className="resume-confirm-main">
        <div className="resume-confirm-heder">
          <Header />
        </div>
        <div className="resume-confirm-body">
          <div className="resume-confirm-body-main">
            <div className="resume-confirm-body-heder">
              <div className="resume-confirm-body-title">
                <p>Ready for upload!</p>
              </div>
            </div>

            <div className="resume-confirm-input-box-main">
              <div className="resume-confirm-input-box-resume-icon">
                <img src={resumeIcon} alt="Resume Icon" />
              </div>

              <div className="resume-confirm-input-box-content">
                <div className="resume-confirm-input-box-title">
                  <p>File Selected: {file ? file.name : "No file selected"}</p>
                </div>
                <div className="resume-confirm-input-box-sub-title">
                  <p>We are all set! Let's polish your resume!</p>
                </div>
              </div>

              <div
                className="resume-confirm-input-box-browes-btn"
                onClick={handleContinue}
              >
                <p>Continue</p>
              </div>
            </div>

            <div className="resume-confirm-footer-main">
              <div className="resume-confirm-footer-title">
                <p>Or you can always build a new resume from scratch.</p>
              </div>
              <div
                className="resume-confirm-footer-back-btn"
                onClick={handleBack}
              >
                <p>Back</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Resumeconfirm;
