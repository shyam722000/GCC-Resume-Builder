import React, { useState, useContext, useEffect } from "react";
import "./Education.css";
import "./modal.css";
import previewimg from "../../../IMAGES/landing/cv.jpg";
import { ResumeContext } from "../../../context/ResumeContext";
import ResumeTemplates from "../../../Pages/Templates/ResumeTemplates";
import Modal from "../../Modal/Modal";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { FaTrash } from "react-icons/fa6";
import { MdEdit } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import TemplatePopup from "../ChangeTemplate/Templatepopup";
import axiosInstance from "../../../utils/axiosinstance";
import { baseUrl, resumeSession } from "../../../utils/constants";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";
import GoBack from "../../../components/Goback/Goback";

const Education = ({ setActiveSection, activeSubStep, setActiveSubStep }) => {
  const [step, setStep] = useState(1);
  const [isTemplatePopupOpen, setIsTemplatePopupOpen] = useState(false);
  const {
    resumeData,
    addEducation,
    editEducation,
    deleteEducation,
    setResumeData,
  } = useContext(ResumeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { section, subStep } = useParams();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [educationDetails, setEducationDetails] = useState({
    id: null,
    institute: "",
    cityCountry: "",
    qualification: "",
    fieldOfStudy: "",
    honours: "",
    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
  });
  const [showNoEducationPopup, setShowNoEducationPopup] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [educationToDelete, setEducationToDelete] = useState(null);
  const [showIntro, setShowIntro] = useState(() => {
    const hideIntroTips = localStorage.getItem("hideIntroTips");
    return hideIntroTips !== "true";
  });

  const [cameFromFinal, setCameFromFinal] = useState(
    localStorage.getItem("cameFromFinal") === "true"
  );

  const handleChangeTemplateClick = () => {
    setIsTemplatePopupOpen(true);
  };
  const handleClosePopupTemplate = () => {
    setIsTemplatePopupOpen(false);
  };

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
  }, []);

  useEffect(() => {
    if (!subStep) setActiveSubStep("introduction");
  }, [subStep, setActiveSubStep]);

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
    const hideIntroTips = localStorage.getItem("hideIntroTips");
    if (hideIntroTips === "true" && subStep === "introduction") {
      setActiveSubStep("educationform");
      navigate("/resume-form/education/educationform");
    }
  }, [subStep, setActiveSubStep, navigate]);

  // Sync educationDetails with resumeData for live preview
 useEffect(() => {
  if (activeSubStep === "educationform") {
    const hasAnyField =
      educationDetails.institute ||
      educationDetails.cityCountry ||
      educationDetails.qualification ||
      educationDetails.fieldOfStudy ||
      educationDetails.startMonth ||
      educationDetails.startYear ||
      educationDetails.endMonth ||
      educationDetails.endYear;

    if (hasAnyField || isEditing) {
      setResumeData((prev) => {
        const education = Array.isArray(prev.education) ? prev.education : [];
        const updatedEducation = isEditing
          ? education.map((edu) =>
              edu.id === educationDetails.id ? educationDetails : edu
            )
          : [
              ...education.filter((edu) => edu.id !== "temp"),
              { ...educationDetails, id: "temp" },
            ];
        return { ...prev, education: updatedEducation };
      });
    } else {
      setResumeData((prev) => ({
        ...prev,
        education: Array.isArray(prev.education)
          ? prev.education.filter((edu) => edu.id !== "temp")
          : [],
      }));
    }
  }
}, [educationDetails, isEditing, setResumeData, activeSubStep]);

  const validateForm = () => {
    const {
      institute,
      cityCountry,
      qualification,
      fieldOfStudy,
      startMonth,
      startYear,
      endMonth,
      endYear,
    } = educationDetails;

    if (
      !institute ||
      !cityCountry ||
      !qualification ||
      !fieldOfStudy ||
      !startMonth ||
      !startYear ||
      !endMonth ||
      !endYear
    ) {
      toast.error("Please fill out all required fields!", {
        position: "top-right",
      });
      return false;
    }
    return true;
  };

  const handleEditEducation = (edu) => {
    setEducationDetails(edu);
    setIsEditing(true);
    setActiveSubStep("educationform");
    navigate("/resume-form/education/educationform", {
      state: { cameFromFinal },
    });
  };

  const handleNextStep = () => {
    if (activeSubStep === "educationform" && !validateForm()) {
      return;
    }

    const nextStep = {
      introduction: "educationform",
      educationform: "educationsummary",
      educationsummary: "skills",
    }[activeSubStep];

    if (activeSubStep === "introduction" && nextStep === "educationform") {
      resetForm();
      setIsEditing(false);
    }

    if (nextStep === "skills") {
      if (cameFromFinal) {
        setActiveSection("final-overview");
        navigate("/resume-final-part");
      } else {
        setActiveSection("skills");
        const hideIntroTips = localStorage.getItem("hideIntroTips") === "true";
        const nextSkillsStep = hideIntroTips ? "skills-add" : "skills-overview";
        navigate(`/resume-form/skills/${nextSkillsStep}`, {
          state: { cameFromFinal },
        });
      }
    } else {
      setActiveSubStep(nextStep);
      navigate(`/resume-form/education/${nextStep}`, {
        state: { cameFromFinal },
      });
    }
  };

  const handlePrevStep = () => {
    const hasIntroBeenShown = localStorage.getItem("hideIntroTips");
    const prevStep = {
      educationform: "introduction",
      educationsummary: "educationform",
    }[activeSubStep];

    if (activeSubStep === "educationsummary" && prevStep === "educationform") {
      resetForm();
      setIsEditing(false);

      if (localStorage.getItem("cameFromFinal") === "true") {
        localStorage.removeItem("cameFromFinal");
        navigate("/resume-final-part");
        return;
      }
    }

    if (
      activeSubStep === "educationform" &&
      localStorage.getItem("cameFromFinal") === "true"
    ) {
      setActiveSubStep("educationsummary");
      navigate("/resume-form/education/educationsummary");
      return;
    }

    if (prevStep) {
      if (activeSubStep === "educationform" && hasIntroBeenShown === "true") {
        setActiveSection("work-history");
        navigate("/resume-form/work-history/summary");
      } else {
        setActiveSubStep(prevStep);
        navigate(`/resume-form/education/${prevStep}`);
      }
    } else {
      setActiveSection("work-history");
      navigate("/resume-form/work-history/summary");
    }
  };

  const saveEducationToAPI = async (educationData) => {
    const resumeId = localStorage.getItem("resumeId");
    if (!resumeId) {
      toast.error("Resume ID not found. Please create a resume first.");
      throw new Error("No resume ID");
    }

    const formData = new FormData();
    formData.append("resumeId", resumeId);
    formData.append("section_type", "education");
    formData.append("title", "Education");
    formData.append("content", JSON.stringify(educationData));

    try {
      const response = await axiosInstance.put(
        baseUrl + resumeSession,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      if (response.status === 200) {
        console.log("Education section updated:", response.data);
        return response.data;
      }
      throw new Error("Failed to update education section");
    } catch (error) {
      console.error("Error saving education:", error);
      throw error;
    }
  };

  const handleNoEducationConfirm = () => {
    setShowNoEducationPopup(false);
    setActiveSection("skills");
    const hideIntroTips = localStorage.getItem("hideIntroTips") === "true";
    const nextSkillsStep = hideIntroTips ? "skills-add" : "skills-overview";
    navigate(`/resume-form/skills/${nextSkillsStep}`);
  };

  const handleSaveEducation = async () => {
    const hasRequiredFields =
      educationDetails.institute &&
      educationDetails.cityCountry &&
      educationDetails.qualification &&
      educationDetails.fieldOfStudy &&
      educationDetails.startMonth &&
      educationDetails.startYear &&
      educationDetails.endMonth &&
      educationDetails.endYear;

    if (resumeData.education.length === 0 && !hasRequiredFields) {
      setShowNoEducationPopup(true);
      return;
    }
    if (resumeData.education.length > 0 && !hasRequiredFields) {
      setActiveSubStep("educationsummary");
      navigate("/resume-form/education/educationsummary");
      return;
    }

    if (!validateForm()) return;

    let updatedEducation;

    if (isEditing) {
      editEducation(educationDetails);
      updatedEducation = resumeData.education.map((edu) =>
        edu.id === educationDetails.id ? educationDetails : edu
      );
    } else {
      const newEducation = { ...educationDetails, id: Date.now() };
      addEducation(newEducation);
      updatedEducation = [
        ...resumeData.education.filter((edu) => edu.id !== "temp"),
        newEducation,
      ];
    }

    try {
      await saveEducationToAPI(updatedEducation);

      toast.success(
        isEditing
          ? "Education updated successfully!"
          : "Education added successfully!",
        { position: "top-right" }
      );

      resetForm();
      setActiveSubStep("educationsummary");
      navigate("/resume-form/education/educationsummary");
    } catch (error) {
      toast.error("Failed to save education. Please try again.");
    }
  };

  const handleDontShowTips = () => {
    localStorage.setItem("hideIntroTips", "true");
    setShowIntro(false);
    setActiveSubStep("educationform");
    navigate("/resume-form/education/educationform");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEducationDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePreview = () => {
    setIsPreviewOpen(true);
  };

  const resetForm = () => {
    setEducationDetails({
      id: null,
      institute: "",
      cityCountry: "",
      qualification: "",
      fieldOfStudy: "",
      honours: "",
      startMonth: "",
      startYear: "",
      endMonth: "",
      endYear: "",
    });
  };

  const handleConfirmDelete = (id) => {
    deleteEducation(id);
    toast.success("Education deleted successfully!", { position: "top-right" });
    setShowDeleteConfirmation(false);
  };

  const handleDeleteEducation = (id) => {
    setEducationToDelete(id);
    setShowDeleteConfirmation(true);
  };

  const handleAddAnotherEducation = () => {
    resetForm();
    setIsEditing(false);
    setActiveSubStep("educationform");
    navigate("/resume-form/education/educationform");
  };

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  return (
    <div className="Education_container">
      <ToastContainer />
      <PreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        resumeData={resumeData}
      />
      {activeSubStep === "introduction" && showIntro && (
        <div className="EducationIntroContainer">
          <div className="EducationIntro">
            <div className="EducationIntroLeft">
              <GoBack
                className="Education_goBack"
                sectionNumber="3"
                sectionName="Education"
                onGoBack={() => {
                  setActiveSection("work-history");
                  navigate("/resume-form/work-history/summary");
                }}
              />

              <h2 className="Education_heading">Education</h2>
              <p className="Education_subHeading">
                Let's start on this; begin with your most recent qualifications
                and work backwards.
              </p>
              <p className="Education_description">
                Start with your most recent qualification and work backwards.
              </p>
              <p
                className="Education_noTips"
                onClick={handleDontShowTips}
                style={{ cursor: "pointer" }}
              >
                Don't show me tips anymore {">"}
              </p>
            </div>
            <div className="EducationIntroRight">
              <div className="Education_preview">
                {resumeData.selectedTemplate && (
                  <img
                    src={
                      templates.find(
                        (t) => t.id === resumeData.selectedTemplate
                      )?.thumbnail || previewimg
                    }
                    alt="Selected Template"
                  />
                )}
                <p
                  className="CvHead_changeTemplate"
                  onClick={handleChangeTemplateClick}
                >
                  Change Template
                </p>
                {isTemplatePopupOpen && (
                  <TemplatePopup onClose={handleClosePopupTemplate} />
                )}
              </div>
            </div>
          </div>
          {/* Buttons for Desktop */}
          <div className="Education_buttons">
            <button
              className="Education_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button>
            <button className="Education_next-btn" onClick={handleNextStep}>
              Next: Education
            </button>
          </div>
          {/* Bottom Bar for Mobile */}

          <div className="WorkHistory_bottomBar">
            <button
              className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
              onClick={handleNextStep}
              type="button"
            >
              Next: Education
            </button>
          </div>
        </div>
      )}

      {activeSubStep === "educationform" && (
        <div className="Education_formContainer">
          <div className="Education_leftContent">
            <GoBack
              sectionNumber="3"
              sectionName="Education"
              onGoBack={handlePrevStep}
            />
            <h2 className="Education_formHeading">
              Tell us about your education
            </h2>
            <p className="Education_formSubHeading">
              List universities, colleges, or institutions where you studied. If
              you didn't attend further education, then list your school or any
              other place of training, particularly if it corresponds to the
              position sought.
            </p>
          </div>
          <div className="Education_form">
            <div className="Education_row">
              <div className="Education_inputGroup">
                <label>Institute Name</label>
                <input
                  type="text"
                  name="institute"
                  value={educationDetails.institute}
                  onChange={handleChange}
                  placeholder="Enter institute name"
                />
              </div>
              <div className="Education_inputGroup">
                <label>City / Country</label>
                <input
                  type="text"
                  name="cityCountry"
                  value={educationDetails.cityCountry}
                  onChange={handleChange}
                  placeholder="Enter city or country"
                />
              </div>
            </div>
            <div className="Education_row">
              <div className="Education_inputGroup">
                <label>Qualification</label>
                <input
                  type="text"
                  name="qualification"
                  value={educationDetails.qualification}
                  onChange={handleChange}
                  placeholder="Enter qualification"
                />
              </div>
              <div className="Education_inputGroup">
                <label>Field of Study</label>
                <input
                  type="text"
                  name="fieldOfStudy"
                  value={educationDetails.fieldOfStudy}
                  onChange={handleChange}
                  placeholder="Enter field of study"
                />
              </div>
            </div>
            <div className="Education_row">
              <div className="Education_inputGroup Education_honours">
                <label>
                  Honours <span className="optional">(optional)</span>
                </label>
                <input
                  type="text"
                  name="honours"
                  value={educationDetails.honours}
                  onChange={handleChange}
                  placeholder="Enter honours"
                />
              </div>
              <div className="Education_dateContainer">
                <div className="Education_inputGroupDate">
                  <label>Start Date</label>
                  <div className="Education_dateRow">
                    <select
                      name="startMonth"
                      value={educationDetails.startMonth}
                      onChange={handleChange}
                    >
                      <option value="">Month</option>
                      {months.map((month, index) => (
                        <option key={index} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      name="startYear"
                      value={educationDetails.startYear}
                      onChange={handleChange}
                      placeholder="Year"
                    />
                  </div>
                </div>
                <div className="Education_inputGroupDate">
                  <label>End Date</label>
                  <div className="Education_dateRow">
                    <select
                      name="endMonth"
                      value={educationDetails.endMonth}
                      onChange={handleChange}
                    >
                      <option value="">Month</option>
                      {months.map((month, index) => (
                        <option key={index} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      name="endYear"
                      value={educationDetails.endYear}
                      onChange={handleChange}
                      placeholder="Year"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Buttons for Desktop */}
          <div className="Education_buttons">
            <button
              className="Education_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button>
            <button
              className="Education_next-btn"
              onClick={handleSaveEducation}
            >
              Next
            </button>
            {showNoEducationPopup && (
              <div className="vaidedu_no-education-popup">
                <div className="vaidedu_popup-content">
                  <button
                    className="vaidedu_popup-close"
                    onClick={() => setShowNoEducationPopup(false)}
                  >
                    ✕
                  </button>
                  <h3>MORE INFORMATION NEEDED</h3>
                  <p>
                    It looks like you haven't entered any education details.
                    <br />
                    We recommend you add at least one qualification if possible.
                  </p>
                  <button
                    className="vaidedu_popup-add-btn"
                    onClick={() => setShowNoEducationPopup(false)}
                  >
                    Add
                  </button>
                  <p
                    className="vaidedu_no-education-link"
                    onClick={handleNoEducationConfirm}
                  >
                    I don't have any education details to add
                  </p>
                </div>
              </div>
            )}
          </div>
          {/* Bottom Bar for Mobile */}

          <div className="WorkHistory_bottomBar">
            <button
              className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
              onClick={handleSaveEducation}
              type="button"
            >
              Next
            </button>
          </div>
          <PreviewModal
            isOpen={isPreviewOpen}
            onClose={() => setIsPreviewOpen(false)}
            resumeData={resumeData}
          />
        </div>
      )}

      {activeSubStep === "educationsummary" && (
        <div className="EducationSummary_container">
          <div className="EducationSummary_left">
            <GoBack
              sectionNumber="3"
              sectionName="Education"
              onGoBack={handlePrevStep}
            />
            <h2 className="EducationSummary_heading">Education summary</h2>
            {resumeData.education
              .filter((edu) => edu.id !== "temp") // Exclude temporary entry from summary
              .map((edu, index) => (
                <div
                  key={edu.id}
                  className="education-summary-item"
                  // onClick={() => handleEditEducation(edu)}
                >
                  <span className="education-summary-index">{index + 1}</span>
                  <div className="EducationSummary_actionsContainer">
                    <div className="EducationSummary_actions">
                      <span className="EducationSummary_edit">
                        <MdEdit
                          style={{ color: "#6d0eb2" }}
                          onClick={() => handleEditEducation(edu)}
                        />
                      </span>
                      <span
                        className="EducationSummary_delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDeleteEducation(edu.id);
                        }}
                      >
                        <FaTrash style={{ color: "#6d0eb2" }} />
                      </span>
                    </div>
                  </div>
                  <div className="education-summary-header">
                    <span className="education-summary-title">
                      {edu.qualification} at {edu.institute}
                    </span>
                  </div>
                  <div className="edudetails">
                    <p>
                      {edu.startMonth} {edu.startYear} - {edu.endMonth}{" "}
                      {edu.endYear} | {edu.cityCountry}
                    </p>
                    <p>{edu.honours && `Honours: ${edu.honours}`}</p>
                  </div>
                </div>
              ))}
            <button
              className="Education_add-btn"
              onClick={handleAddAnotherEducation}
            >
              + Add another qualification
            </button>
            {/* Buttons for Desktop */}
            <div className="EducationSummary_footer">
              <button className="Education_preview-btn" onClick={handlePreview}>
                Preview
              </button>
              <button className="Education_next-btn" onClick={handleNextStep}>
                Next: Skills
              </button>
            </div>
            {/* Bottom Bar for Mobile */}

            <div className="WorkHistory_bottomBar">
              <button
                className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
                onClick={handleNextStep}
                type="button"
              >
                Next: Skills
              </button>
            </div>
          </div>
          <div className="EducationSummary_right">
            <div className="Education_template-preview">
              {resumeData.selectedTemplate && (
                <img
                  src={
                    templates.find((t) => t.id === resumeData.selectedTemplate)
                      ?.thumbnail || previewimg
                  }
                  alt="Selected Template"
                />
              )}
              <p
                className="CvHead_changeTemplate"
                onClick={handleChangeTemplateClick}
              >
                Change Template
              </p>
              {isTemplatePopupOpen && (
                <TemplatePopup onClose={handleClosePopupTemplate} />
              )}
            </div>
          </div>
        </div>
      )}
      {showDeleteConfirmation && (
        <div
          className="edu-modal-overlay"
          onClick={() => setShowDeleteConfirmation(false)}
        >
          <div
            className="edu-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="edu-modal-header">
              <div></div>
              <h2 className="edu-modal-title">Are you sure?</h2>
              <button
                className="edu-modal-close"
                onClick={() => setShowDeleteConfirmation(false)}
              >
                ×
              </button>
            </div>
            <div className="edu-modal-body">
              <p className="edu-modal-message">
                Are you sure you want to delete this entry? You cannot undo this
                action!
              </p>
            </div>
            <div className="edu-modal-footer">
              <button
                className="edu-modal-cancel"
                onClick={() => setShowDeleteConfirmation(false)}
              >
                Cancel
              </button>
              <button
                className="edu-modal-confirm"
                onClick={() => handleConfirmDelete(educationToDelete)}
              >
                Yes, delete entry
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Education;
