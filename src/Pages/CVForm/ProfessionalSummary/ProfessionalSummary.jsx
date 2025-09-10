import React, { useContext, useState, useEffect, useRef } from "react";
import { ResumeContext } from "../../../context/ResumeContext";
import "./ProfessionalSummary.css";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import ResumeTemplates from "../../Templates/ResumeTemplates";
import {
  FaBold,
  FaItalic,
  FaUnderline,
  FaListUl,
  FaListOl,
  FaUndo,
  FaRedo,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import ProfessionalPopup from "./Professionalpopup";
import Pro_WritewithAi from "./Pro_WritewithAi";
import axiosInstance from "../../../utils/axiosinstance";
import { baseUrl, resumeSession, AiSummary } from "../../../utils/constants";
import GoBack from "../../../components/Goback/Goback";

import { FaSearch } from "react-icons/fa";

const ProfessionalSummary = ({ setActiveSection }) => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const [selectedSummary, setSelectedSummary] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const editorRef = useRef(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPopupVisible, setIsPopupVisible] = useState(() => {
    return !resumeData.profile || resumeData.profile.trim() === "";
  });
  const [isAIPopupVisible, setIsAIPopupVisible] = useState(false);
  const aiPopupRef = useRef(null);
  const rewritePopupRef = useRef(null);
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0 });
  const [isRewritePopupVisible, setIsRewritePopupVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [cameFromFinal, setCameFromFinal] = useState(
    localStorage.getItem("cameFromFinal") === "true"
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    try {
      const resumeId = localStorage.getItem("resumeId");
      const response = await generateSummaryAPI(resumeData);

      console.log("summary", response.summary.ProfessionalSummary);

      setResumeData((prev) => ({
        ...prev,
        profile: response.summary.ProfessionalSummary, // Adjust according to API response
      }));

      setIsPopupVisible(false);
    } catch (error) {
      toast.error("Failed to generate summary");
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePopupClose = () => {
    setIsPopupVisible(false);
  };

  useEffect(() => {
    if (resumeData.profile && resumeData.profile.trim() !== "") {
      setIsPopupVisible(false);
    }
  }, [resumeData.profile]);

  const handleSearch = () => {
    // fetchSuggestions(searchTerm);
    alert("integration have to be done");
  };

  console.log("summary", cameFromFinal);

  const handleNext = async () => {
    try {
      await saveSummaryToAPI(resumeData.profile);

      if (cameFromFinal) {
        localStorage.removeItem("cameFromFinal");
        setActiveSection("final-overview");
        navigate("/resume-final-part");
      } else {
        setActiveSection("finalize");
        navigate("/resume-form/finalize/new");
      }
    } catch (error) {
      toast.error("Failed to save summary");
    }
  };

  const handleGoBack = () => {
    if (localStorage.getItem("cameFromFinal") === "true") {
      localStorage.removeItem("cameFromFinal");
      navigate("/resume-final-part");
    } else {
      setActiveSection("skills");
      navigate("/resume-form/skills/skills-add");
    }
  };

  const openRewritePopup = () => {
    setIsRewritePopupVisible(true);
    setIsAIPopupVisible(false); // Close AI popup when opening rewrite popup
  };
  const closeRewritePopup = () => {
    setIsRewritePopupVisible(false);
  };

  const toggleAIPopup = () => {
    setIsAIPopupVisible(!isAIPopupVisible);
    setIsRewritePopupVisible(false); // Ensure rewrite popup is closed when opening AI popup

    if (!isAIPopupVisible) {
      const button = document.querySelector(".ai-btn");
      if (button) {
        const rect = button.getBoundingClientRect();
        setPopupPosition({
          top: rect.top + window.scrollY - 60, // Adjust 60px above the button
          left: rect.left + window.scrollX,
        });
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (aiPopupRef.current && !aiPopupRef.current.contains(event.target)) {
        setIsAIPopupVisible(false);
      }
      if (
        rewritePopupRef.current &&
        !rewritePopupRef.current.contains(event.target)
      ) {
        setIsRewritePopupVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const sampleSummaries = [
    "Enhanced manufacturing processes by implementing automated quality control systems, resulting in a 20% reduction in defects and improving overall product reliability.",
    "Implemented a cost-saving measure by optimizing the design of a mechanical component, resulting in a 10% reduction in manufacturing costs without compromising performance.",
    "Led a cross-functional team in the development of a new product line, increasing revenue by 15% and expanding market share.",
  ];

  const filteredSummaries = sampleSummaries.filter((summary) =>
    summary.toLowerCase().includes(searchTerm.toLowerCase())
  );
  useEffect(() => {
    if (
      editorRef.current &&
      resumeData.profile !== editorRef.current.innerHTML
    ) {
      editorRef.current.innerHTML = resumeData.profile || "";
    }
  }, [resumeData.profile]);

  const saveSummaryToAPI = async (summaryData) => {
    const resumeId = localStorage.getItem("resumeId");
    if (!resumeId) {
      toast.error("Resume ID not found!");
      throw new Error("No resume ID");
    }

    const formData = new FormData();
    formData.append("resumeId", resumeId);
    formData.append("section_type", "summary");
    formData.append("title", "Summary");
    formData.append("content", JSON.stringify(summaryData));

    try {
      const response = await axiosInstance.put(
        `${baseUrl}${resumeSession}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      return response.data;
    } catch (error) {
      console.error("Error saving summary:", error);
      throw error;
    }
  };

  const generateSummaryAPI = async (resumeData) => {
    try {
      // Extract relevant resume details
      const payload = {
        jobTitle: resumeData.jobTitle,
        skills: resumeData.skills.blocks.map((block) => block.text),
        workExperience: resumeData.workExperience.map((exp) => ({
          position: exp.workposition,
          company: exp.company,
          achievements: JSON.parse(exp.description).blocks.map((b) => b.text),
        })),
        education: resumeData.education.map((edu) => ({
          degree: edu.degree,
          institution: edu.school,
          field: edu.fieldOfStudy,
        })),
        projects: resumeData.projects.map((proj) => ({
          title: proj.projectName,
          description: proj.description,
        })),
        certifications: resumeData.certifications,
        existingSummary: resumeData.profile,
      };

      const response = await axiosInstance.post(
        `${baseUrl}${AiSummary}`, 
        payload
      );

      return response.data;
    } catch (error) {
      console.error("Error generating summary:", error);
      throw error;
    }
  };

  const saveProfileToResume = () => {
    if (editorRef.current) {
      const selection = window.getSelection();
      const range = selection.getRangeAt(0);

      setResumeData((prevData) => ({
        ...prevData,
        profile: editorRef.current.innerHTML,
      }));

      selection.removeAllRanges();
      selection.addRange(range);
    }
  };

  const formatText = (command) => {
    saveProfileToResume();
  };
  const handleAddSummary = (summary) => {
    if (editorRef.current) {
      // Append the new summary to the existing content
      editorRef.current.innerHTML += `<p>${summary}</p>`;

      // Save the updated content in resumeData
      saveProfileToResume();
    }
  };

return (
  <div className="ProfessionalSummary_container">
    {isPopupVisible && (
      <ProfessionalPopup
        onClose={handlePopupClose}
        onGenerate={handleGenerateSummary}
        isGenerating={isGenerating}
      />
    )}
    {/* Main Content */}
    {!isPopupVisible && (
      <div className="ProfessionalSummary_main">
        <div className="ProfessionalSummary_heading">
           <GoBack
              sectionNumber="5"
              sectionName="Summary"
              onGoBack={handleGoBack}
            />
          <h2>Briefly tell us about your background</h2>
          <p className="ProfessionalSummary_subheading">
            Use the samples below and tailor them to fit your experience and
            the role.
          </p>
        </div>

        <div className="ProfessionalSummary_content">
          {/* Left: AI & Manual Input */}
          <div className="ProfessionalSummary_input">
            <div className="ProfessionalSummary_ai">
              <p className="ProfessionalSummary_ai_Heading">
                Professional summaries created for you
              </p>
              <p className="ProfessionalSummary_ai_SubHeading">
                Generate up to three personalized summaries based on your
                skills and work history.
              </p>
              <button className="ai-btn">Write with AI</button>
              {isAIPopupVisible && (
                <div
                  className="ai-popup-container"
                  ref={aiPopupRef}
                  style={{
                    top: popupPosition.top + "px",
                    left: popupPosition.left + "px",
                  }}
                >
                  <div className="ai-popup-menu">
                    <p className="Profess-ai-generate">Generate Content</p>
                    <p
                      className="Profess-ai-rewrite"
                      onClick={openRewritePopup}
                    >
                      Rewrite Sections
                    </p>
                  </div>
                </div>
              )}
            </div>

            {isRewritePopupVisible && (
              <Pro_WritewithAi onClose={closeRewritePopup} />
            )}

            {/* Text Editor */}
            <div className="text-editor">
              <div className="toolbar">
                <button onClick={() => formatText("bold")} title="Bold">
                  <FaBold />
                </button>
                <button onClick={() => formatText("italic")} title="Italic">
                  <FaItalic />
                </button>
                <button
                  onClick={() => formatText("underline")}
                  title="Underline"
                >
                  <FaUnderline />
                </button>
                <button
                  onClick={() => formatText("insertUnorderedList")}
                  title="Bullet List"
                >
                  <FaListUl />
                </button>
                <button
                  onClick={() => formatText("insertOrderedList")}
                  title="Numbered List"
                >
                  <FaListOl />
                </button>
                <button onClick={() => formatText("undo")} title="Undo">
                  <FaUndo />
                </button>
                <button onClick={() => formatText("redo")} title="Redo">
                  <FaRedo />
                </button>
              </div>

              <div
                className="ProfessionalSummary_editor"
                contentEditable="true"
                ref={editorRef}
                suppressContentEditableWarning={true}
                placeholder="Write your summary here..."
                onInput={saveProfileToResume}
              ></div>
            </div>
          </div>

          <div className="ProfessionalSummary_samples">
            <p className="ProfessionalSummary_samples_Heading">
              Add summary just by clicking
            </p>
            <div className="summary_searchContainer">
              <input
                type="text"
                className="skills-searchInput"
                placeholder="Search job title or Keywords"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
              />
              <FaSearch className="search-icon" onClick={handleSearch} />
            </div>
            {isLoading && (
              <div className="loading-indicator">
                <div className="simple-spinner"></div>
              </div>
            )}

            {filteredSummaries.length > 0 ? (
              filteredSummaries.map((summary, index) => (
                <div key={index} className="summary-item">
                  <button
                    className="add-btn"
                    onClick={() => handleAddSummary(summary)}
                  >
                    Add
                  </button>
                  <p>{summary}</p>
                </div>
              ))
            ) : (
              <p className="no-results">No matching summaries found.</p>
            )}
          </div>
        </div>

        {/* Buttons for Desktop */}
        <div className="ProfessionalSummary_buttons">
          <button
            className="ProfessionalSummary_prevbtn"
            onClick={() => setIsPreviewOpen(true)}
          >
            Preview
          </button>
          <button
            className="ProfessionalSummary_next-btn"
            onClick={handleNext}
          >
            Next
          </button>
        </div>
        {/* Bottom Bar for Mobile */}
        <div className="WorkHistory_bottomBar">
            <button
              className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
              onClick={handleNext}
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
  </div>
);
};

export default ProfessionalSummary;
