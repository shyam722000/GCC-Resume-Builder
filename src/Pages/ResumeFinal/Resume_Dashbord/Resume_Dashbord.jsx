import React, { useState, useEffect, useContext, useRef } from "react";
import "./Resume_Dashbord.css";
// import Sidebar_dashboard from "../../ResumeFinal/Resume_Dashbord/Sidebar_dashboard";
import Sidebartwo from "../Sidebartwo";
import Logout from "../../../utils/Logout";
import more from "../../../IMAGES/dashboard-dot.png";
import previewimage from "../../../IMAGES/resume.png";
import logo from "../../../IMAGES/logo/svgtopng/one.png";
import { toast } from "react-toastify";
import axiosInstance from "../../../utils/axiosinstance";
import { baseUrl, myresumes, resumeDatas } from "../../../utils/constants";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { ResumeContext } from "../../../context/ResumeContext";
import { FaBars } from "react-icons/fa";
import closeIcone from "../../../IMAGES/close.png";

function Resume_Dashbord() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { setResumeData, resumeData } = useContext(ResumeContext);
  const [activePopup, setActivePopup] = useState(null);
  const navigate = useNavigate();
  const [username, setUsername] = useState("Guest");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setUsername(storedName);
    }
  }, []);

  const handleClick = () => {
    // Preserve cv-heading fields and reset others
    setResumeData({
      // Keep cv-heading fields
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
    navigate("/Choose-your-resumeflow");
  };

  const handleOptionsClick = (resumeId, e) => {
    e.stopPropagation();
    setActivePopup(activePopup === resumeId ? null : resumeId);
  };

  const handleClosePopup = () => {
    setActivePopup(null);
  };

  useEffect(() => {
    const handleClickOutsidePopup = (e) => {
      if (
        !e.target.closest(".more-options") &&
        !e.target.closest(".resumeOptionsPopup-container")
      ) {
        handleClosePopup();
      }
    };

    document.addEventListener("click", handleClickOutsidePopup);
    return () => document.removeEventListener("click", handleClickOutsidePopup);
  }, []);

  useEffect(() => {
    const handleClickOutsideSidebar = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        !event.target.closest(".mobile-menu-icon")
      ) {
        setIsSidebarOpen(false);
      }
    };

    if (isSidebarOpen) {
      document.addEventListener("mousedown", handleClickOutsideSidebar);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutsideSidebar);
    };
  }, [isSidebarOpen]);

  const handleResumeClick = async (resumeId) => {
    try {
      const response = await axiosInstance.get(
        `${baseUrl + resumeDatas}${resumeId}/`
      );
      const resumeData = transformBackendDataToContextFormat(response.data);
      setResumeData(resumeData);
      localStorage.setItem("resumeData", JSON.stringify(resumeData));
      navigate("/resume-final-design");
    } catch (error) {
      toast.error("Failed to load resume");
    }
  };

  const transformBackendDataToContextFormat = (backendData) => {
    const transformed = {
      selectedTemplate: backendData.template_name || "template2",
      title: backendData.title || "My Resume",
      lineHeight: 1.2,
      firstName: "",
      lastName: "",
      jobTitle: "",
      email: "",
      phone: "",
      linkedin: "",
      website: [],
      profileImg: backendData.image || "",
      city: "",
      country: "",
      postalCode: "",
      profile: "",
      workExperience: [],
      education: [],
      skills: { blocks: [], entityMap: {} },
      languages: [],
      hobbies: [],
      awards: { blocks: [], entityMap: {} },
      certifications: { blocks: [], entityMap: {} },
      projects: [],
      customSections: [],
      websites: [],
      selectedColor: "",
      capitalizationMode: "normal",
      selectedFont: "Arial",
      selectedFontSize: 7,
      selectedSubheadingFontSize: 10,
      selectedDateFormat: "MM/DD/YYYY",
      iconStyle: "default",
      dateOfBirth: "",
      nationality: "",
      maritalStatus: "",
      visaStatus: "",
      gender: "",
      religion: "",
      passport: "",
      other: "",
    };

    backendData.sections.forEach((section) => {
      switch (section.section_type) {
        case "personal":
          transformed.firstName = section.content.firstName || "";
          transformed.lastName = section.content.lastName || "";
          transformed.jobTitle = section.content.jobTitle || "";
          transformed.email = section.content.email || "";
          transformed.phone = section.content.phone || "";
          transformed.linkedin = section.content.linkedin || "";
          transformed.website = section.content.website || [];
          transformed.city = section.content.city || "";
          transformed.country = section.content.country || "";
          transformed.postalCode = section.content.postalCode || "";
          transformed.dateOfBirth = section.content.dateOfBirth || "";
          transformed.nationality = section.content.nationality || "";
          transformed.maritalStatus = section.content.maritalStatus || "";
          transformed.visaStatus = section.content.visaStatus || "";
          transformed.gender = section.content.gender || "";
          transformed.religion = section.content.religion || "";
          transformed.passport = section.content.passport || "";
          transformed.other = section.content.other || "";
          break;
        case "experience":
          transformed.workExperience = section.content.map((exp) => ({
            id: exp.id || uuidv4(),
            workposition: exp.workposition || "",
            company: exp.company || "",
            city: exp.city || "",
            country: exp.country || "",
            startYear: exp.startYear || "",
            endYear: exp.endYear || "Present",
            description: exp.description || "",
          }));
          break;
        case "education":
          transformed.education = section.content.map((edu) => ({
            id: edu.id || uuidv4(),
            institute: edu.institute || "",
            cityCountry: edu.cityCountry || "",
            qualification: edu.qualification || "",
            fieldOfStudy: edu.fieldOfStudy || "",
            honours: edu.honours || "",
            startMonth: edu.startMonth || "",
            startYear: edu.startYear || "",
            endMonth: edu.endMonth || "",
            endYear: edu.endYear || "",
          }));
          break;
        case "skills":
          transformed.skills = {
            blocks: section.content.blocks || [],
            entityMap: section.content.entityMap || {},
          };
          break;
        case "summary":
          transformed.profile = section.content || "";
          break;
        case "languages":
          transformed.languages = section.content.map((lang) => ({
            language: lang.language || "",
            proficiency: lang.proficiency || "",
          }));
          break;
        case "projects":
          transformed.projects = section.content.map((proj) => ({
            id: uuidv4(),
            name: proj.name || "",
            description: proj.description || "",
          }));
          break;
        case "hobbies":
          transformed.hobbies = section.content || [];
          break;
        case "awards":
          transformed.awards = {
            blocks: section.content.blocks || [],
            entityMap: section.content.entityMap || {},
          };
          break;
        case "certificates":
          transformed.certifications = {
            blocks: section.content.blocks || [],
            entityMap: section.content.entityMap || {},
          };
          break;
        case "websites":
          transformed.websites = section.content.map((site) => ({
            id: uuidv4(),
            label: site.label || "",
            url: site.url || "",
          }));
          break;
        case "custom":
          transformed.customSections.push({
            id: uuidv4(),
            title: section.title,
            content: section.content,
          });
          break;
        default:
          console.warn(`Unknown section type: ${section.section_type}`);
      }
    });

    if (backendData.image) {
      transformed.profileImg = `${baseUrl}${backendData.image}`;
    }

    return transformed;
  };

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const response = await axiosInstance.get(`${baseUrl + myresumes}`);
        setResumes(response.data);
      } catch (err) {
        setError(err.message);
        toast.error("Failed to load resumes");
      } finally {
        setLoading(false);
        setIsLoaded(true);
      }
    };

    fetchResumes();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (loading) {
    return (
      <div className="resume-full-page-loader">
        <div className="resume-loader-content">
          <div className="resume-spinner" />
          <p>Loading resumes...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="dashboard-container">Error: {error}</div>;
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <img src={logo} alt="" className="" />
        {/* Mobile Menu Icon */}
        <div
          className={`mobile-menu-icondash ${isSidebarOpen ? "hidden" : ""}`}
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          <FaBars size={24} />
        </div>
      </header>

      <div className="dashboard-main">
        {/* Sidebar */}
        <div
          ref={sidebarRef}
          className={`dashboard-sidebar ${isSidebarOpen ? "open" : ""}`}
        >
          <Sidebartwo />
          {/* Close Button for Mobile Sidebar */}
          <div
            className="mobile-sidebar-close"
            onClick={toggleSidebar}
            aria-label="Close sidebar"
          >
            <img src={closeIcone} alt="Close" />
          </div>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-header-section">
            <div className="dashboard-header-main">
              <p className="dashboard-title">My Documents</p>
              <button className="create-new-btn" onClick={handleClick}>
                Create New
              </button>
            </div>
            <div className="dashboard-header-resumetext">Resumes</div>
          </div>

          <div className="resume-list">
            {/* New Resume Card */}
            <div className="resume-card new-resume" onClick={handleClick}>
              <span>+</span>
              <p>New Resume</p>
            </div>

            {resumes.map((resume) => (
              <div key={resume.id} className="resume-card">
                {resume.template_thumbnail ? (
                  <img
                    src={resume.template_thumbnail}
                    alt={`${resume.title} Preview`}
                    onClick={() => handleResumeClick(resume.id)}
                  />
                ) : (
                  <img src={previewimage} alt="Default Resume Preview" />
                )}

                <div className="resume-namecontainers">
                  <div className="resume-header">
                    <p className="resume-title">{resume.title}</p>
                    <img
                      src={more}
                      alt="Options"
                      className="more-options"
                      onClick={(e) => handleOptionsClick(resume.id, e)}
                    />
                  </div>
                  {activePopup === resume.id && (
                    <div className="resumeOptionsPopup-container">
                      <ul className="resumeOptionsPopup-list">
                        <li onClick={() => handleResumeClick(resume.id)}>
                          Edit
                        </li>
                        <li>Rename</li>
                        <li>Duplicate</li>
                        <li style={{ color: "red" }}>Delete</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume_Dashbord;