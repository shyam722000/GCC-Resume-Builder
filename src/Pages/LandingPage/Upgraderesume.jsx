import React from "react";
import "./Upgraderesume.css";
import "./Upgrade_resumeone.css";
import meter from "../../IMAGES/payment/meter.png";
import points from "../../IMAGES/landing/points.png";
import pencil from "../../IMAGES/landing/pencil.png";
import tick from "../../IMAGES/landing/tick.png";
import resumeupgrade from "../../IMAGES/landing/cvhalf.jpg";

function Upgraderesume() {
  return (
    <div className="upgraderesume">
      <div className="upgraderesumewithtools">
        <div className="upgraderesumegcc-text">
          <div className="upgraderesumegccfirsttext">
          <p>
            Upgrade your{" "}
            <span className="upgraderesumehighlight-upgrade">
              <img src={pencil} alt="" /> resume
            </span>{" "}
          </p>
          </div>
         
          <p> with these tools</p>
        </div>

        <div className="upgraderesume-body-container">
          <div className="upgraderesume-body-subcontainer">
            <div className="upgraderesume-body-title">
              <p>Content generation made easy with AI</p>
            </div>

            <div className="upgrade-resume-points">
              <div className="upgrade-resume-point">
                <img src={points} alt="" />
                <p>AI writer for generating your experience bullet points</p>
              </div>
              <div className="upgrade-resume-point">
                <img src={points} alt="" />
                <p>AI writer for generating your experience bullet points</p>
              </div>
            </div>

            <div className="upgrade-resume-body-left-footer-main">
              <div className="upgrade-resume-body-left-footer-sub">
                <p className="upgrade-resume-body-left-footer-sub-title">
                  Add phrases just by clicking
                </p>
                <div className="upgrade-resume-body-left-footer-designation">
                  <p>Mechanical Engineer</p>
                </div>
                <div className="upgrade-resume-body-left-footer-content">
                  <div className="upgrade-resume-body-left-footer-content-add-btn">
                    Add
                  </div>
                  <p>
                    Implemented automated quality control, cutting defects by
                    20% and boosting reliability.
                  </p>
                </div>
                <div className="upgrade-resume-body-left-footer-content">
                  <div className="upgrade-resume-body-left-footer-content-add-btn">
                    Add
                  </div>
                  <p>
                    Optimized a mechanical design, cutting manufacturing costs
                    by 10% without performance loss.
                  </p>
                </div>
              </div>
              <div className="upgrade-resume-body-left-footer-left">
                <div className="upgrade-resume-body-left-footer-left-plus-btn">
                  <p>+</p>
                </div>
              </div>
            </div>
          </div>

          <div className="upgraderesume-body-subcontainer-1">
            <div className="Upgrade-Resume_feature">
              <p className="Upgrade-Resume_feature_Main">
                Upload existing resume & optimize instantly
              </p>
              <p className="Upgrade-Resume_feature_Sub">
                <img src={points} alt="" />
                Have an existing resume? Upload and let AI enhance it with
                better structure, phrasing, and ATS compliance.
              </p>
            </div>
            <div className="Upgrade-Resume_feature">
              <p className="Upgrade-Resume_feature_Main">
                GCC-Optimized Resume Templates
              </p>
              <p className="Upgrade-Resume_feature_Sub">
                {" "}
                <img src={points} alt="" />
                Professional templates designed for GCC hiring—ATS-friendly and
                recruiter-approved.
              </p>
            </div>
          </div>
        </div>

        {/* bottom section */}
        <div className="Upgrade_container">
          <div className="Upgrade_left-section">
            <div className="Upgrade_resume-feature-card ">
              <p className="Upgrade_resume-feature-card-firstPara">
               Share & Download
              </p>
              <p className="Upgrade_resume-feature-card-secondPara">
                Stand out with GCC Resume customize and manage multiple resumes
                for any job application.
              </p>
              <div className="Upgradeiconcontainer">
                <div className="Upgrade_plus-icon">+</div>
              </div>
            </div>

            <div className="Upgrade_rightcards">
              <div className=" Upgrade_purple-card">
                <p>Manage Multiple CVs</p>
                <div className="Upgradeiconsection">
                  <div className="Upgrade_plus-icon">
                    <img src={tick} alt="" />
                  </div>
                </div>
              </div>

              <div className="Upgrade_resume-feature-badge">
                <p>ATS-Friendly & AI-Optimized</p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="Upgrade_right-section">
            <div className="Upgrade_resume-border">
              <img
                src={resumeupgrade}
                alt="Resume Preview"
                className="Upgrade_resume-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Upgraderesume;
