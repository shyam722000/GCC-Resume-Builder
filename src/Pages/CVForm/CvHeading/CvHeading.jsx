import React, { useContext, useEffect, useState, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ResumeContext } from "../../../context/ResumeContext";
import ResumeTemplates from "../../../Pages/Templates/ResumeTemplates";
import "./CvHeading.css";
import PopupModal from "../../CVForm/CvHeading/Popup";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import previewimg from "../../../IMAGES/landing/cv.jpg";
import profile from "../../../IMAGES/profile.png";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaTrash, FaEdit } from "react-icons/fa";
import TemplatePopup from "../ChangeTemplate/Templatepopup";
import { baseUrl, resumeSession } from "../../../utils/constants";
import axiosInstance from "../../../utils/axiosinstance";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";
import "./imagep.css";
import GoBack from "../../../components/Goback/Goback";

// Utility function to convert blob to base64
const blobToBase64 = (blob) =>
  new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.readAsDataURL(blob);
  });

const CVHeading = ({ setActiveSection }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [cameFromFinal, setCameFromFinal] = useState(false);
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showPreview, setShowPreview] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [extraFields, setExtraFields] = useState(() => {
    const savedFields = sessionStorage.getItem("extraFields");
    return savedFields ? JSON.parse(savedFields) : [];
  });
  const fileInputRef = useRef(null);
  const [isTemplatePopupOpen, setIsTemplatePopupOpen] = useState(false);
  const imageRef = useRef(null);
  const [showUploadPopup, setShowUploadPopup] = useState(false);
  const [showAdjustPopup, setShowAdjustPopup] = useState(false);
  const [tempImage, setTempImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });

  const handleUploadClick = () => {
    setShowUploadPopup(true);
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast.error("Please upload a valid image file.");
        return;
      }
      const imageUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        setImageDimensions({ width: img.naturalWidth, height: img.naturalHeight });
        setTempImage(imageUrl);
        setShowUploadPopup(false);
        setShowAdjustPopup(true);
        setZoomLevel(1);
        setPosition({ x: 0, y: 0 });
      };
      img.src = imageUrl;
    }
  };

  const handleSaveImage = async () => {
    const previewSize = 200;
    const exportSize = 300;
    const ratio = window.devicePixelRatio || 1;

    const canvas = document.createElement("canvas");
    canvas.width = exportSize * ratio;
    canvas.height = exportSize * ratio;
    const ctx = canvas.getContext("2d");

    ctx.scale(ratio, ratio);
    ctx.beginPath();
    ctx.arc(exportSize / 2, exportSize / 2, exportSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    const img = imageRef.current;
    if (!img) return;

    const minDimension = Math.min(imageDimensions.width, imageDimensions.height);
    const baseScale = exportSize / previewSize;
    const scaledZoom = zoomLevel * (exportSize / minDimension);
    const scaledWidth = imageDimensions.width * scaledZoom;
    const scaledHeight = imageDimensions.height * scaledZoom;

    const previewToExportScale = exportSize / previewSize;
    const offsetX = position.x * previewToExportScale;
    const offsetY = position.y * previewToExportScale;
    const centerX = (exportSize - scaledWidth) / 2 + offsetX;
    const centerY = (exportSize - scaledHeight) / 2 + offsetY;

    const maxOffsetX = exportSize / 2;
    const maxOffsetY = exportSize / 2;
    const clampedX = Math.max(-maxOffsetX, Math.min(maxOffsetX, centerX));
    const clampedY = Math.max(-maxOffsetY, Math.min(maxOffsetY, centerY));

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.beginPath();
    ctx.arc(exportSize / 2, exportSize / 2, exportSize / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, clampedX, clampedY, scaledWidth, scaledHeight);
    ctx.restore();

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const base64Image = await blobToBase64(blob);
      setResumeData((prev) => ({ ...prev, profileImg: base64Image }));
      setShowAdjustPopup(false);
      setTempImage(null);
      if (tempImage) URL.revokeObjectURL(tempImage);
    }, "image/png", 1.0);
  };

  useEffect(() => {
    const savedResumeData = localStorage.getItem("resumeData");
    if (savedResumeData) {
      const parsedData = JSON.parse(savedResumeData);
      // Ensure profileImg is set correctly (base64 or default)
      if (parsedData.profileImg && !parsedData.profileImg.startsWith("data:image/")) {
        parsedData.profileImg = profile; // Fallback if not base64
      }
      setResumeData((prev) => ({ ...prev, ...parsedData }));
    }
  }, [setResumeData]);

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
  }, [resumeData]);

  const handleDeleteImage = () => {
    setResumeData((prevData) => ({
      ...prevData,
      profileImg: "",
    }));
    setShowUploadPopup(false);
    setShowAdjustPopup(false);
    setTempImage(null);
    if (tempImage) URL.revokeObjectURL(tempImage);
  };

  const handleZoomChange = (e) => {
    setZoomLevel(parseFloat(e.target.value));
  };

  const handleDragStart = (e) => {
    if (e.type === "mousedown") {
      setIsDragging(true);
    }
  };

  const handleDragging = (e) => {
    if (isDragging) {
      setPosition((prev) => ({
        x: prev.x + e.movementX,
        y: prev.y + e.movementY,
      }));
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleChangeTemplateClick = () => {
    setIsTemplatePopupOpen(true);
  };

  const [showPopup, setShowPopup] = useState(() => {
    const hasPopupBeenShown = sessionStorage.getItem("hasPopupBeenShown");
    return !hasPopupBeenShown;
  });

  useEffect(() => {
    sessionStorage.setItem("extraFields", JSON.stringify(extraFields));
  }, [extraFields]);

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
  }, []);

  const handleClosePopupTemplate = () => {
    setIsTemplatePopupOpen(false);
  };

  const handleAddField = (type) => {
    if (!extraFields.includes(type)) {
      setExtraFields([...extraFields, type]);
      setResumeData({
        ...resumeData,
        [type]: "",
      });
    }
  };

  const handleChange = (e, fieldName = null) => {
    const { name, value } = e.target;
    setResumeData((prevData) => ({
      ...prevData,
      [fieldName || name]: value,
    }));
  };

  useEffect(() => {
    const storedTemplate = localStorage.getItem("selectedTemplate");

    if (!resumeData.selectedTemplate && !storedTemplate) {
      navigate("/ChooseTemplate");
    } else if (!resumeData.selectedTemplate && storedTemplate) {
      setResumeData((prevData) => ({
        ...prevData,
        selectedTemplate: storedTemplate,
      }));
    }
  }, [resumeData, setResumeData, navigate]);

  const handleClosePopup = () => {
    setShowPopup(false);
    sessionStorage.setItem("hasPopupBeenShown", "true");
  };

  const goback = () => {
    if (localStorage.getItem("cameFromFinal") === "true") {
      localStorage.removeItem("cameFromFinal");
      navigate("/resume-final-part");
    } else {
      navigate("/ChooseTemplate");
    }
  };

  useEffect(() => {
    if (localStorage.getItem("cameFromFinal") === "true") {
      setCameFromFinal(true);
    }
  }, []);

  const handleNextClick = async () => {
    if (
      !resumeData.firstName ||
      !resumeData.jobTitle ||
      !resumeData.country ||
      !resumeData.phone ||
      !resumeData.email
    ) {
      toast.error("Please fill out all the required fields before proceeding.");
      return;
    }

    try {
      const resumeId = localStorage.getItem("resumeId");

      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("section_type", "personal");
      formData.append("title", "Personal Information");
      formData.append(
        "content",
        JSON.stringify({
          firstName: resumeData.firstName,
          lastName: resumeData.lastName,
          jobTitle: resumeData.jobTitle,
          city: resumeData.city,
          country: resumeData.country,
          postalCode: resumeData.postalCode,
          phone: resumeData.phone,
          email: resumeData.email,
          linkedin: resumeData.linkedin || "",
          website: resumeData.website || "",
        })
      );
      if (resumeData.profileImg && resumeData.profileImg.startsWith("data:image/")) {
        fetch(resumeData.profileImg)
          .then((res) => res.blob())
          .then((blob) => {
            formData.append("image", blob, "profile.png");
          });
      }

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
        console.log("Section updated:", response.data);
        setActiveSection("work-history");

        const cameFromFinal = localStorage.getItem("cameFromFinal") === "true";
        const hideIntroTips = localStorage.getItem("hideIntroTips") === "true";
        if (cameFromFinal) {
          localStorage.removeItem("cameFromFinal");
          navigate("/resume-final-part");
        } else {
          const nextStep = hideIntroTips ? "form" : "intro";
          navigate(`/resume-form/work-history/${nextStep}`);
        }
      } else {
        console.error("Failed to update section");
      }
    } catch (error) {
      console.error("Error updating section:", error);
    }
  };

  const handlePersonalDetailsClick = () => {
    if (!resumeData.firstName || !resumeData.lastName || !resumeData.jobTitle) {
      toast.error(
        "Please fill out all required fields (First Name, Last Name, Job Title) before proceeding."
      );
      return;
    }
    if (cameFromFinal) {
      localStorage.setItem("cameFromFinal", "true");
    }

    setActiveSection("personal-details");
    navigate("/resume-form/personal-details");
  };

  return (
    <div className="CvHead_container">
      <ToastContainer />
      {showPopup && (
        <PopupModal
          title="You're ready to go!"
          message="Add your contact details, and we'll help you build each section. Edit now or later; we save your work as you go along."
          buttonText="Add contact details"
          onClose={handleClosePopup}
        />
      )}
      {!showPopup && (
        <div className="CvHead_left">
          <div className="CvHead_headingContainer">
            <GoBack
              sectionNumber="1"
              sectionName="CV Heading"
              onGoBack={goback}
            />
            <h2 className="CvHead_heading">
              What's the best way for employers to contact you?
            </h2>
            <p className="CvHead_subtext">
              We suggest including an email and phone number
            </p>
          </div>

          {/* Profile Upload */}
          <div className="CvHead_profileAndForm">
            <div className="CvHead_profileUpload">
              <div className="profile-image-container">
                <img
                  src={resumeData.profileImg || profile}
                  alt="Profile Preview"
                  className="CvHead_profileImg"
                  onClick={handleUploadClick}
                  style={{
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    cursor: "pointer",
                    border: "2px solid #ccc",
                  }}
                />
              </div>
              <input
                type="file"
                id="CvHead_fileInput"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: "none" }}
                ref={fileInputRef}
              />
              {resumeData.profileImg && (
                <div className="Profile-images-container" style={{ marginTop: "10px" }}>
                  <button
                    className="image-action-btn"
                    onClick={handleUploadClick}
                    style={{
                      marginRight: "10px",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    <FaEdit size={20} color="#007bff" />
                  </button>
                  <button
                    className="image-action-btn"
                    onClick={handleDeleteImage}
                    style={{ background: "none", border: "none", cursor: "pointer" }}
                  >
                    <FaTrash size={20} color="#ff4444" />
                  </button>
                </div>
              )}
              {!resumeData.profileImg && (
                <button
                  className="upload-image-btn"
                  onClick={handleUploadClick}
                  style={{
                    marginTop: "5px",
                    background: "none",
                    border: "none",
                    color: "#202021",
                    cursor: "pointer",
                    fontWeight: "500",
                    fontSize: "11px",
                  }}
                >
                  + Upload Image
                </button>
              )}

              {showUploadPopup && (
                <div
                  className="popup-overlayimage"
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1000,
                  }}
                >
                  <div
                    className="popup-contentimg"
                    style={{
                      background: "#fff",
                      padding: "20px",
                      borderRadius: "8px",
                      maxWidth: "400px",
                      width: "90%",
                      textAlign: "center",
                    }}
                  >
                    <h3 style={{ marginBottom: "15px" }}>Edit Your Picture</h3>
                    <p style={{ marginBottom: "15px", color: "#666" }}>
                      Change or remove your current photo.
                    </p>
                    <img
                      src={resumeData.profileImg || profile}
                      alt="Current Profile"
                      className="popup-previewimg"
                      style={{
                        width: "100px",
                        height: "100px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        marginBottom: "15px",
                      }}
                    />
                    <button
                      onClick={() => fileInputRef.current.click()}
                      style={{
                        padding: "10px 20px",
                        background: "#007bff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        marginBottom: "10px",
                        width: "100%",
                      }}
                    >
                      Upload New
                    </button>
                    {resumeData.profileImg && (
                      <button
                        onClick={handleDeleteImage}
                        style={{
                          padding: "10px 20px",
                          background: "#ff4444",
                          color: "#fff",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          marginBottom: "10px",
                          width: "100%",
                        }}
                      >
                        Remove Photo
                      </button>
                    )}
                    <button
                      onClick={() => setShowUploadPopup(false)}
                      style={{
                        padding: "10px 20px",
                        background: "#ccc",
                        color: "#000",
                        border: "none",
                        borderRadius: "4px",
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {showAdjustPopup && tempImage && (
                <div
                  className="popup-overlayimage"
                  style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    zIndex: 1000,
                  }}
                >
                  <div
                    className="popup-contentimg"
                    style={{
                      background: "#fff",
                      padding: "20px",
                      borderRadius: "8px",
                      maxWidth: "400px",
                      width: "90%",
                      textAlign: "center",
                    }}
                  >
                    <h3 style={{ marginBottom: "15px" }}>Adjust Your Photo</h3>
                    <p style={{ marginBottom: "15px", color: "#666" }}>
                      Drag to reposition or use the slider to zoom.
                    </p>
                    <div
                      className="image-crop-container"
                      style={{
                        width: "200px",
                        height: "200px",
                        borderRadius: "50%",
                        overflow: "hidden",
                        margin: "0 auto",
                        position: "relative",
                        border: "2px solid #007bff",
                        cursor: isDragging ? "grabbing" : "grab",
                      }}
                      onMouseDown={handleDragStart}
                      onMouseMove={handleDragging}
                      onMouseUp={handleDragEnd}
                      onMouseLeave={handleDragEnd}
                      onTouchStart={(e) => {
                        setIsDragging(true);
                        const touch = e.touches[0];
                        setPosition((prev) => ({
                          x: prev.x,
                          y: prev.y,
                        }));
                      }}
                      onTouchMove={(e) => {
                        if (isDragging) {
                          const touch = e.touches[0];
                          setPosition((prev) => ({
                            x: prev.x + (touch.clientX - touch.clientX),
                            y: prev.y + (touch.clientY - touch.clientY),
                          }));
                        }
                      }}
                      onTouchEnd={() => setIsDragging(false)}
                    >
                      <img
                        ref={imageRef}
                        src={tempImage}
                        alt="Adjust Preview"
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: `translate(-50%, -50%) scale(${zoomLevel}) translate(${position.x}px, ${position.y}px)`,
                          transformOrigin: "center",
                          minWidth: "100%",
                          minHeight: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="3"
                      step="0.1"
                      value={zoomLevel}
                      onChange={handleZoomChange}
                      style={{
                        width: "80%",
                        margin: "20px auto",
                        display: "block",
                      }}
                    />
                    <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                      <button
                        onClick={handleSaveImage}
                        style={{
                          padding: "10px 20px",
                          background: "#007bff",
                          color: "#fff",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setShowAdjustPopup(false);
                          setTempImage(null);
                          if (tempImage) URL.revokeObjectURL(tempImage);
                        }}
                        style={{
                          padding: "10px 20px",
                          background: "#ccc",
                          color: "#000",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="CvHead_formand_preview">
              {/* Form Fields */}
              <div className="CvHead_form">
                {/* First Name & Last Name */}
                <div className="CvHead_inputGroup CvHead_nameGroup">
                  <div className="CvHead_inputField">
                    <label htmlFor="firstName">First Name*</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="First Name*"
                      value={resumeData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="CvHead_inputField">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Last Name"
                      value={resumeData.lastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Job Title */}
                <div className="CvHead_inputGroup">
                  <div className="CvHead_inputField">
                    <label htmlFor="jobTitle">Job Title*</label>
                    <input
                      type="text"
                      id="jobTitle"
                      name="jobTitle"
                      placeholder="Job Title*"
                      value={resumeData.jobTitle}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* City, Country & Postal Code */}
                <div className="CvHead_inputGroup CvHead_locationGroup">
                  <div className="CvHead_inputField">
                    <label htmlFor="city">City*</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      placeholder="City*"
                      value={resumeData.city}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="CvHead_inputField">
                    <label htmlFor="country">Country*</label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      placeholder="Country*"
                      value={resumeData.country}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="CvHead_inputField">
                    <label htmlFor="postalCode">Postal Code</label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      placeholder="Postal Code"
                      value={resumeData.postalCode}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="CvHead_inputGroup CvHead_contactGroup">
                  <div className="CvHead_inputField">
                    <label htmlFor="phone">Phone*</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Phone*"
                      value={resumeData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="CvHead_inputField">
                    <label htmlFor="email">Email*</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Email*"
                      value={resumeData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                {/* LinkedIn & Website (Optional Fields) */}
                <div className="CvHead_inputGroup CvHead_additionalGroup">
                  {extraFields.includes("linkedin") && (
                    <div className="CvHead_inputField">
                      <label htmlFor="linkedin">LinkedIn</label>
                      <input
                        type="text"
                        id="linkedin"
                        name="linkedin"
                        placeholder="LinkedIn URL"
                        value={resumeData.linkedin}
                        onChange={handleChange}
                      />
                    </div>
                  )}
                  {extraFields.includes("website") && (
                    <div className="CvHead_inputField">
                      <label htmlFor="website">Website</label>
                      <input
                        type="text"
                        id="website"
                        name="website"
                        placeholder="Website URL"
                        value={resumeData.website}
                        onChange={handleChange}
                      />
                    </div>
                  )}
                </div>

                {/* Additional Information */}
                <div className="CvHead_extraInfo">
                  <p>Add additional information to your CV (optional)</p>
                  <div>
                    {!extraFields.includes("linkedin") && (
                      <button
                        className="CvHead_infoButton"
                        type="button"
                        onClick={() => handleAddField("linkedin")}
                      >
                        + LinkedIn
                      </button>
                    )}
                    {!extraFields.includes("website") && (
                      <button
                        type="button"
                        className="CvHead_infoButton"
                        onClick={() => handleAddField("website")}
                      >
                        + Website
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="CvHead_right">
                <aside className="CvHead_preview_template">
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
                </aside>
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

          {isTemplatePopupOpen && (
            <TemplatePopup onClose={handleClosePopupTemplate} />
          )}

          {/* Buttons for Desktop */}
          <div className="CvHead_buttons">
            <button
              type="button"
              className="CvHead_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button>
            <PreviewModal
              isOpen={isPreviewOpen}
              onClose={() => setIsPreviewOpen(false)}
              resumeData={resumeData}
            />

            <div className="CvHead_nextBtnContainer">
              <button
                className="CvHead_nextBtn"
                onClick={handlePersonalDetailsClick}
              >
                Personal Details
              </button>
              <button className="CvHead_nextBtn" onClick={handleNextClick}>
                Next
              </button>
            </div>
          </div>

          {/* Bottom Bar for Mobile */}
          <div className="WorkHistoryIntro_bottomBar">
            <button
              className="WorkHistoryIntro_bottomBarBtn WorkHistoryIntro_nextBtnMobile"
              onClick={handlePersonalDetailsClick}
            >
              Personal Details
            </button>
            <button
              className="WorkHistoryIntro_bottomBarBtn WorkHistoryIntro_nextBtnMobile"
              onClick={handleNextClick}
              type="button"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CVHeading;