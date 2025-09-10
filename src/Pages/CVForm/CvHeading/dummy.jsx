import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ResumeContext } from "../../context/ResumeContext";
import ResumeTemplates from "../../Pages/Templates/ResumeTemplates";
import "./ResumeForm.css";

const ResumeForm = () => {
  const navigate = useNavigate();
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const [showPreview, setShowPreview] = useState(true);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [extraFields, setExtraFields] = useState([]);

  const handleAddField = (type) => {
    setExtraFields([...extraFields, type]);
    setResumeData({
      ...resumeData,
      [type]: "",
    });
  };

  const handleChange = (e, type) => {
    setResumeData({
      ...resumeData,
      [type]: e.target.value,
    });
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

  return (
    <div className="CvForm_resume-form-container">
      {/* Sidebar */}
      <aside className="CvForm_sidebar">
        <h2 className="CvForm_logo">GCCResumeBuilder</h2>
        <ul className="CvForm_steps">
          <li className="CvForm_active">1. CV Heading</li>
          <li>2. Professional Summary</li>
          <li>3. Work History</li>
          <li>4. Education</li>
          <li>5. Skills</li>
          <li>6. Finalise</li>
        </ul>
      </aside>

      {/* Resume Form */}
      <div className="CvForm_form-rightsidemain">
        <main className="CvForm_resume-form-content">
          {/* first */}
          <div className="CvForm_form-rightsidetopcontainer">
            <div className="CvForm_form-header">
              <a className="CvForm_back-link" onClick={() => navigate(-1)}>
                &lt; Go Back
              </a>
              <h1>What's the best way for employers to contact you?</h1>
              <p>We suggest including an email and phone number.</p>
            </div>

            <form>
              <div className="CvForm_profile-upload">
                <img
                  src="hi"
                  alt="Profile"
                  className="CvForm_profile-preview"
                />
                <label htmlFor="profileImage" className="CvForm_upload-label">
                  Upload Photo
                </label>
                <input type="file" id="profileImage" accept="image/*" hidden />
              </div>

              <div className="CvForm_form-group">
                <div className="CvForm_input-group">
                  <div>
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="First Name"
                      value={resumeData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Last Name"
                      value={resumeData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="CvForm_input-group">
                  <div>
                    <label htmlFor="jobTitle">Job Title</label>
                    <input
                      type="text"
                      id="jobTitle"
                      name="jobTitle"
                      placeholder="Job Title"
                      value={resumeData.jobTitle}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="CvForm_input-group">
                  <div>
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      placeholder="City"
                      value={resumeData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="country">Country</label>
                    <input
                      type="text"
                      id="country"
                      name="country"
                      placeholder="Country"
                      value={resumeData.country}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="postalCode">Postal Code</label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      placeholder="Postal Code"
                      value={resumeData.postalCode}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="CvForm_input-group">
                  <div>
                    <label htmlFor="phone">Phone</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={resumeData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      value={resumeData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="CvForm_additional-info">
                  <label className="CvForm_additional-info-label">
                    <strong>Add additional information to your CV</strong>{" "}
                    <span>(optional)</span>
                  </label>

                  <div className="CvForm_info-buttons">
                    <button
                      type="button"
                      className="CvForm_info-btn"
                      onClick={() => handleAddField("linkedin")}
                    >
                      + LinkedIn
                    </button>
                    <button
                      type="button"
                      className="CvForm_info-btn"
                      onClick={() => handleAddField("website")}
                    >
                      + Website
                    </button>
                  </div>

                  <div className="CvForm_additional-inputs">
                    {extraFields.includes("linkedin") && (
                      <input
                        type="text"
                        placeholder="Enter LinkedIn URL"
                        value={resumeData.linkedin || ""}
                        onChange={(e) => handleChange(e, "linkedin")}
                        className="CvForm_additional-input"
                      />
                    )}

                    {extraFields.includes("website") && (
                      <input
                        type="text"
                        placeholder="Enter Website URL"
                        value={resumeData.website || ""}
                        onChange={(e) => handleChange(e, "website")}
                        className="CvForm_additional-input"
                      />
                    )}
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div className="CvForm_template-preview-container">
            <div className="CvForm_resume-preview">
              <aside className="CvForm_preview_template">
                <ResumeTemplates resumeData={resumeData} />
              </aside>
            </div>
          </div>
        </main>

        <div className="CvForm_form-footer">
          <div className="CvForm_form-buttons">
            <button
              type="button"
              className="CvForm_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button>
          </div>
          <div className="CvForm_form-nextpage-btn">
            <button type="submit" className="CvForm_prev-btn">
              Optional: Personal Details
            </button>
            <button type="submit" className="CvForm_next-btn">
              Next: Work History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeForm;
