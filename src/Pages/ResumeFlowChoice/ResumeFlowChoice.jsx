
import "./ResumeFlowChoice.css";
import Header from "../../components/layout/Header";
import resumbg from "../../IMAGES/resumebg.png";
import { useNavigate } from "react-router-dom";
import GlobalHeader from "../../components/Header/Header"; 
import React, { useContext } from "react";
import { ResumeContext } from "../../context/ResumeContext";


function ResumeFlowChoice() {
  const navigate = useNavigate();
  const { setResumeData, resumeData } = useContext(ResumeContext);

  const Uploadresume = () => {
    navigate("/Upload-resume");
  };

  const Buildnewresume = () => {
    setResumeData({
      firstName: resumeData.firstName || "",
      lastName: resumeData.lastName || "",
      jobTitle: resumeData.jobTitle || "",
      email: resumeData.email || "",
      phone: resumeData.phone || "",
      linkedin: resumeData.linkedin || "",
      website: resumeData.website || [],
      profileImg: resumeData.profileImg || "",
      country: resumeData.country || "",
      city: resumeData.city || "",
      postalCode: resumeData.postalCode || "",
      // Reset all other fields to initial values
      lineHeight: 1.2,
      selectedTemplate: "",
      selectedColor: resumeData.selectedColor || "",
      capitalizationMode: resumeData.capitalizationMode || "normal",
      selectedFont: resumeData.selectedFont || "",
      selectedFontSize: resumeData.selectedFontSize || 7,
      selectedSubheadingFontSize: resumeData.selectedSubheadingFontSize || 10,
      selectedDateFormat: resumeData.selectedDateFormat || "MM/DD/YYYY",
      iconStyle: resumeData.iconStyle || "default",
      profile: "",
      workExperience: [],
      education: [],
      skills: { blocks: [], entityMap: {} },
      languages: [],
      hobbies: [],
      certifications: { blocks: [], entityMap: {} },
      customSections: [],
      projects: [],
      awards: { blocks: [], entityMap: {} },
      dateOfBirth: "",
      nationality: "",
      maritalStatus: "",
      visaStatus: "",
      gender: "",
      religion: "",
      passport: "",
      other: "",
    });
    navigate("/ChooseTemplate");
  };
  return (
    <>
      <div className="new-resume-choice-main">
      <GlobalHeader noBg />
        {/* section 1 */}
        <div className="new-resume-section-1-main">
          <div className="new-resume-section-1-main-div">
            <div className="section-one">
              <div className="new-resume-section-title">
                <p>How would you like to start?</p>
              </div>
              <div className="new-resume-section-options">
                <div className="new-resume-chice-upload" onClick={Uploadresume}>
                  {/* Time Saver Label */}
                  <div className="time-saver-label">Time saver!</div>

                  <p className="new-resume-chice-upload-title">
                    Upload your current resume
                  </p>
                  <p className="new-resume-chice-upload-content">
                    We'll move everything to your new template.
                  </p>
                </div>

                <div
                  className="new-resume-chice-upload"
                  onClick={Buildnewresume}
                >
                  <p className="new-resume-chice-upload-title">
                    Build a new resume{" "}
                  </p>
                  <p className="new-resume-chice-upload-content">
                    We'll guide you through each section.
                  </p>
                </div>
              </div>
              <div className="new-resume-section-footer">
                <p>
                  By clicking any of the above options, you agree to our Terms
                  and Conditions and Privacy Policy.
                </p>
              </div>

              <div className="new-resume-choice-image">
                <img src={resumbg} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ResumeFlowChoice;
