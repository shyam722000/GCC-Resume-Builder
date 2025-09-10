import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../../../context/ResumeContext";
import "./PersonalDetails.css";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import previewimg from "../../../IMAGES/landing/cv.jpg";
import GoBack from "../../../components/Goback/Goback";

const PersonalDetails = ({ setActiveSection }) => {
  const navigate = useNavigate();
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [extraFields, setExtraFields] = useState(() => {
    const storedExtraFields = localStorage.getItem(
      "personalDetailsExtraFields"
    );
    return storedExtraFields ? JSON.parse(storedExtraFields) : [];
  });
  const [cameFromFinal, setCameFromFinal] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("cameFromFinal") === "true") {
      setCameFromFinal(true);
    }
  }, []);

  useEffect(() => {
    const fieldsToAdd = [];
    if (resumeData.gender) fieldsToAdd.push("gender");
    if (resumeData.religion) fieldsToAdd.push("religion");
    if (resumeData.passport) fieldsToAdd.push("passport");
    if (resumeData.other) fieldsToAdd.push("other");
    setExtraFields((prevFields) => {
      const newFields = [...new Set([...prevFields, ...fieldsToAdd])];
      localStorage.setItem(
        "personalDetailsExtraFields",
        JSON.stringify(newFields)
      );
      console.log("Initialized extraFields from resumeData:", newFields);
      return newFields;
    });
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem(
      "personalDetailsExtraFields",
      JSON.stringify(extraFields)
    );
    console.log("Persisted extraFields to localStorage:", extraFields);
  }, [extraFields]);

  const handleAddField = (type) => {
    if (!extraFields.includes(type)) {
      setExtraFields((prevFields) => {
        const newFields = [...prevFields, type];
        console.log(`Added ${type} to extraFields:`, newFields);
        return newFields;
      });
      if (!resumeData[type]) {
        setResumeData((prevData) => {
          const newData = { ...prevData, [type]: "" };
          console.log(`Initialized ${type} in resumeData:`, newData);
          return newData;
        });
      }
    }
  };

  const handleChange = (e, fieldName = null) => {
    const { name, value } = e.target;
    setResumeData((prevData) => {
      const newData = { ...prevData, [fieldName || name]: value };
      console.log("Updated resumeData:", newData);
      return newData;
    });
  };

  const goback = () => {
    setActiveSection("cv-heading");
    navigate("/resume-form/cv-heading");
  };

  const getWorkHistoryRoute = () => {
    const hideIntroTips = localStorage.getItem("hideIntroTips") === "true";
    const isWorkHistoryCompleted =
      localStorage.getItem("work-history-complete") === "true";

    if (hideIntroTips) {
      return isWorkHistoryCompleted
        ? "/resume-form/work-history/summary"
        : "/resume-form/work-history/form";
    }
    return "/resume-form/work-history/intro";
  };

  const handleNavigation = () => {
    setActiveSection("work-history");

    const cameFromFinal = localStorage.getItem("cameFromFinal") === "true";
    if (cameFromFinal) {
      localStorage.removeItem("cameFromFinal");
      navigate("/resume-final-part");
    } else {
      const workHistoryRoute = getWorkHistoryRoute();
      navigate(workHistoryRoute);
    }
  };

  const safeResumeData = {
    dateOfBirth: "",
    nationality: "",
    maritalStatus: "",
    visaStatus: "",
    gender: "",
    religion: "",
    passport: "",
    other: "",
    ...resumeData,
  };

  return (
    <div className="PersonalDetails_container">
      <div className="PersonalDetails_left">
        <div className="PersonalDetails_headingContainer">
           <GoBack
              sectionNumber="1"
              sectionName="Personal Details"
              onGoBack={goback}
            />
          <h2 className="PersonalDetails_heading">Personal Details</h2>
        </div>

        <div className="PersonalDetails_formand_preview">
          {/* Form Fields */}
          <form className="PersonalDetails_form">
            {/* Date of Birth/Age & Nationality */}
            <div className="PersonalDetails_inputGroup">
              <div className="PersonalDetails_inputField">
                <label htmlFor="dateOfBirth">Date of Birth/Age</label>
                <input
                  type="text"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  placeholder="e.g. dd/mm/yyyy"
                  value={safeResumeData.dateOfBirth}
                  onChange={handleChange}
                />
              </div>
              <div className="PersonalDetails_inputField">
                <label htmlFor="nationality">Nationality</label>
                <input
                  type="text"
                  id="nationality"
                  name="nationality"
                  placeholder="Eg. Indian"
                  value={safeResumeData.nationality}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Marital Status & Visa Status */}
            <div className="PersonalDetails_inputGroup">
              <div className="PersonalDetails_inputField">
                <label htmlFor="maritalStatus">Marital Status</label>
                <select
                  id="maritalStatus"
                  name="maritalStatus"
                  value={safeResumeData.maritalStatus}
                  onChange={handleChange}
                >
                  <option value="" disabled>Select Marital Status</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                </select>
              </div>
              <div className="PersonalDetails_inputField">
                <label htmlFor="visaStatus">Visa Status</label>
                <input
                  type="text"
                  id="visaStatus"
                  name="visaStatus"
                  placeholder="e.g. Full working capabilities"
                  value={safeResumeData.visaStatus}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Dynamically Added Fields */}
            <div className="PersonalDetails_inputGroup">
              {extraFields.includes("gender") && (
                <div className="PersonalDetails_inputField">
                  <label htmlFor="gender">Gender</label>
                  <select
                    id="gender"
                    name="gender"
                    value={safeResumeData.gender}
                    onChange={handleChange}
                  >
                    <option value="" disabled>Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              )}

              {extraFields.includes("religion") && (
                <div className="PersonalDetails_inputField">
                  <label htmlFor="religion">Religion</label>
                  <input
                    type="text"
                    id="religion"
                    name="religion"
                    placeholder="Enter your religion"
                    value={safeResumeData.religion}
                    onChange={handleChange}
                  />
                </div>
              )}

              {extraFields.includes("passport") && (
                <div className="PersonalDetails_inputField">
                  <label htmlFor="passport">Passport</label>
                  <input
                    type="text"
                    id="passport"
                    name="passport"
                    placeholder="Enter passport number"
                    value={safeResumeData.passport}
                    onChange={handleChange}
                  />
                </div>
              )}

              {extraFields.includes("other") && (
                <div className="PersonalDetails_inputField">
                  <label htmlFor="other">Other</label>
                  <input
                    type="text"
                    id="other"
                    name="other"
                    placeholder="Enter other details"
                    value={safeResumeData.other}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>

            {/* Additional Information Buttons */}
            <div className="PersonalDetails_extraInfo">
              <p>Add additional information to your CV (optional)</p>
              <div className="PersonalDetails_infoButtons">
                {!extraFields.includes("gender") && (
                  <button
                    className="PersonalDetails_infoButton"
                    type="button"
                    onClick={() => handleAddField("gender")}
                  >
                    + Gender
                  </button>
                )}
                {!extraFields.includes("religion") && (
                  <button
                    className="PersonalDetails_infoButton"
                    type="button"
                    onClick={() => handleAddField("religion")}
                  >
                    + Religion
                  </button>
                )}
                {!extraFields.includes("passport") && (
                  <button
                    className="PersonalDetails_infoButton"
                    type="button"
                    onClick={() => handleAddField("passport")}
                  >
                    + Passport
                  </button>
                )}
                {!extraFields.includes("other") && (
                  <button
                    className="PersonalDetails_infoButton"
                    type="button"
                    onClick={() => handleAddField("other")}
                  >
                    + Other
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Buttons for Desktop */}
        <div className="PersonalDetails_buttons">
          <button
            type="button"
            className="PersonalDetails_preview-btn"
            onClick={() => setIsPreviewOpen(true)}
          >
            Preview
          </button>
          <PreviewModal
            isOpen={isPreviewOpen}
            onClose={() => setIsPreviewOpen(false)}
            resumeData={safeResumeData}
          />

          <div className="PersonalDetails_nextBtnContainer">
            <button
              className="PersonalDetails_skipBtn"
              onClick={handleNavigation}
            >
              Skip for now
            </button>
            <button
              className="PersonalDetails_nextBtn"
              onClick={handleNavigation}
            >
              Next
            </button>
          </div>
        </div>

        {/* Bottom Bar for Mobile */}
      

        <div className="WorkHistoryIntro_bottomBar">
            <button
              className="WorkHistoryIntro_bottomBarBtn WorkHistoryIntro_nextBtnMobile"
             onClick={handleNavigation}>
            Skip for now
            </button>
            <button
              className="WorkHistoryIntro_bottomBarBtn WorkHistoryIntro_nextBtnMobile"
            onClick={handleNavigation}>
            Next
            </button>
          </div>
      </div>
    </div>
  );
};

export default PersonalDetails;
