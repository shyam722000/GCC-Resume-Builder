import React from "react";
import "./Resumetips.css";
import meter from "../../IMAGES/payment/meter.png";
import points from "../../IMAGES/landing/points.png";
import resumetip from "../../IMAGES/landing/cvverticalhalf.jpg";

const Resumetips = () => {
  return (
    <div className="resumetips-main">
      <div className="resumetips-container">
        <div className="ResumeTip_upgraderesumegcc-text">
          <p>
            Why your job{" "}
            <span className="ResumeTip_upgraderesumehighlight-upgrade">
              <img src={meter} alt="" /> applications
            </span>{" "}
          </p>
          <p> are not getting responses?</p>
        </div>
        <div className="resumetip-grid-container">
          <div className="resumetip-grid-box-left">
            <div className="resumetip-gridboxes">
              <div className="resumetip-card-left">
                <div className="resumetip-card-left-inner">
                  <p className="resumetip-card-left-inner-title">
                    ATS Incompatible
                  </p>
                  <img src={points} alt="" />
                  <div className="resumetip-card-left-inner-content">
                    <p>
                      GCC companies use ATS to filter resumes poor formatting or
                      keywords lead to rejection.
                    </p>
                  </div>
                </div>
              </div>
              <div className="resumetip-card-right">
                <div className="resumetip-card-left-inner">
                  <p className="resumetip-card-left-inner-title">
                    Not Aligned with GCC Job Market Standards
                  </p>
                  <img src={points} alt="" />
                  <div className="resumetip-card-left-inner-content">
                    <p>
                      GCC employers prefer clear, concise resumes generic or
                      international formats may fall short.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="resumetip-gridboxes">
              <div className="resumetip-card-left">
                <div className="resumetip-card-left-inner">
                  <p className="resumetip-card-left-inner-title">
                    Lack of a Strong Executive Summary
                  </p>
                  <img src={points} alt="" />
                  <div className="resumetip-card-left-inner-content">
                    <p>
                      Employers scan resumes in seconds a strong, AI-generated
                      summary boosts visibility..
                    </p>
                  </div>
                </div>
              </div>
              <div className="resumetip-card-right">
                <div className="resumetip-card-left-inner">
                  <p className="resumetip-card-left-inner-title">
                    Missing GCC-Specific Keywords & Job Descriptions{" "}
                  </p>
                  <img src={points} alt="" />
                  <div className="resumetip-card-left-inner-content">
                    <p>
                      ATS and recruiters seek Gulf-specific keywordsmissing them
                      lowers shortlisting chances.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="resumetip-gridboxes">
              <div className="resumetip-card-left">
                <div className="resumetip-card-left-inner">
                  <p className="resumetip-card-left-inner-title">
                    Poor Resume Formatting & Readability
                  </p>
                  <img src={points} alt="" />
                  <div className="resumetip-card-left-inner-content">
                    <p>
                      Cluttered resumes with long text and poor structure reduce
                      readability and impact.
                    </p>
                  </div>
                </div>
              </div>
              <div className="resumetip-card-right">
                <div className="resumetip-card-left-inner">
                  <p className="resumetip-card-left-inner-title">
                    Not Employer Portal Friendly{" "}
                  </p>
                  <img src={points} alt="" />
                  <div className="resumetip-card-left-inner-content">
                    <p>
                      Improper formatting on job portals can prevent employers
                      from seeing your resume.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="resumetip-grid-box-right">
            <img src={resumetip} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resumetips;
