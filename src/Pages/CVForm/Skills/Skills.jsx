import React, { useState, useRef, useContext, useEffect } from "react";
import { ResumeContext } from "../../../context/ResumeContext";
import ResumeTemplates from "../../../Pages/Templates/ResumeTemplates";
import "./Skills.css";
import previewImg from "../../../IMAGES/landing/cv.jpg";
import Modal from "../../Modal/Modal";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import axiosInstance from "../../../utils/axiosinstance";
import {
  baseUrl,
  skillAiSuggestions,
  resumeSession,
} from "../../../utils/constants";
import {
  FaBold,
  FaItalic,
  FaUnderline,
  FaListUl,
  FaListOl,
  FaUndo,
  FaRedo,
} from "react-icons/fa";
import TemplatePopup from "../ChangeTemplate/Templatepopup";
import {
  Editor,
  EditorState,
  RichUtils,
  convertToRaw,
  convertFromRaw,
  ContentState,
  Modifier,
  SelectionState,
} from "draft-js";
import "draft-js/dist/Draft.css";
import { stateToHTML } from "draft-js-export-html";
import { debounce } from "lodash";
import { FaSpinner } from "react-icons/fa";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";
import GoBack from "../../../components/Goback/Goback";


const Skills = ({ setActiveSection, activeSubStep, setActiveSubStep }) => {
  const [isTemplatePopupOpen, setIsTemplatePopupOpen] = useState(false);
  const { resumeData, updateSkills } = useContext(ResumeContext);
  const [isLoading, setIsLoading] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [addedSkills, setAddedSkills] = useState(new Set());
  const { section, subStep } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const editorRef = useRef(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const location = useLocation();
  const [cameFromFinal, setCameFromFinal] = useState(
    localStorage.getItem("cameFromFinal") === "true"
  );
  console.log("skills:", cameFromFinal);
 const [showIntro, setShowIntro] = useState(() => {
  const hideIntroTips = localStorage.getItem("hideIntroTips");
  return hideIntroTips === "true" ? false : true;
});
  const saveSkillsToAPI = async (skillsData) => {
    const resumeId = localStorage.getItem("resumeId");
    if (!resumeId) {
      console.log("Resume ID not found. Please create a resume first.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("section_type", "skills");
      formData.append("title", "Skills");
      formData.append("content", JSON.stringify(skillsData));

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
        console.log("Skills section updated:", response.data);
      }
    } catch (error) {
      console.error("Failed to save skills:", error);
    }
  };

  const [editorState, setEditorState] = useState(() => {
    let initialEditorState;
    if (resumeData.skills && resumeData.skills.blocks) {
      try {
        const contentState = convertFromRaw(resumeData.skills);
        initialEditorState = EditorState.createWithContent(contentState);
        const blockType = contentState.getFirstBlock().getType();
        if (
          blockType !== "unordered-list-item" &&
          blockType !== "ordered-list-item"
        ) {
          initialEditorState = RichUtils.toggleBlockType(
            initialEditorState,
            "unordered-list-item"
          );
        }
      } catch (error) {
        console.error("Error parsing skills data:", error);
        initialEditorState = EditorState.createEmpty();
      }
    } else {
      const contentState = ContentState.createFromText("");
      initialEditorState = EditorState.createWithContent(contentState);
      initialEditorState = RichUtils.toggleBlockType(
        initialEditorState,
        "unordered-list-item"
      );
    }
    return initialEditorState;
  });

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
    const hideIntroTips = localStorage.getItem("hideIntroTips");
    if (hideIntroTips === "true" && subStep === "skills-overview") {
      setActiveSubStep("skills-add");
      navigate("/resume-form/skills/skills-add");
    }
  }, [subStep, setActiveSubStep, navigate]);

  useEffect(() => {
    console.log(resumeData);

    if (!subStep) setActiveSubStep("skills-overview");
  }, [subStep, setActiveSubStep]);

  const toggleInlineStyle = (style) => {
    setEditorState(RichUtils.toggleInlineStyle(editorState, style));
  };

  const toggleBlockType = (blockType) => {
    setEditorState(RichUtils.toggleBlockType(editorState, blockType));
  };

  const handleUndo = () => {
    setEditorState(EditorState.undo(editorState));
  };

  const handleRedo = () => {
    setEditorState(EditorState.redo(editorState));
  };

  useEffect(() => {
    const contentState = editorState.getCurrentContent();
    const rawContent = convertToRaw(contentState);
    rawContent.blocks = rawContent.blocks.filter(
      (block) => block.text.trim() !== ""
    );

    if (JSON.stringify(resumeData.skills) !== JSON.stringify(rawContent)) {
      updateSkills(JSON.stringify(rawContent));
      saveSkillsToAPI(rawContent);
    }

    const currentSkills = getCurrentSkillsFromEditor();
    setAddedSkills((prev) => {
      const newSet = new Set();
      for (const skill of prev) {
        if (currentSkills.includes(skill)) {
          newSet.add(skill);
        }
      }
      return newSet;
    });
  }, [editorState, updateSkills]);

  const getCurrentSkillsFromEditor = () => {
    const contentState = editorState.getCurrentContent();
    const blocks = contentState.getBlocksAsArray();
    return blocks
      .map((block) => block.getText().trim())
      .filter((text) => text.length > 0);
  };

  const insertSkill = (skill) => {
    const contentState = editorState.getCurrentContent();
    const selectionState = editorState.getSelection();

    const lastBlock = contentState.getLastBlock();
    const lastBlockKey = lastBlock.getKey();
    const lastBlockText = lastBlock.getText().trim();
    const blockLength = lastBlock.getLength();

    let newContentState;

    if (lastBlockText === "") {
      const newSelection = SelectionState.createEmpty(lastBlockKey).merge({
        anchorOffset: 0,
        focusOffset: blockLength,
      });

      newContentState = Modifier.replaceText(
        contentState,
        newSelection,
        skill
      );

      newContentState = Modifier.setBlockType(
        newContentState,
        newSelection,
        "unordered-list-item"
      );
    } else {
      const newSelection = SelectionState.createEmpty(lastBlockKey).merge({
        anchorOffset: blockLength,
        focusOffset: blockLength,
      });

      newContentState = Modifier.splitBlock(contentState, newSelection);
      const newBlockKey = newContentState.getLastBlock().getKey();

      newContentState = Modifier.setBlockType(
        newContentState,
        newContentState.getSelectionAfter().merge({
          anchorKey: newBlockKey,
          focusKey: newBlockKey,
          anchorOffset: 0,
          focusOffset: 0,
        }),
        "unordered-list-item"
      );

      newContentState = Modifier.insertText(
        newContentState,
        newContentState.getSelectionAfter(),
        skill
      );
    }

    const newEditorState = EditorState.push(
      editorState,
      newContentState,
      "insert-characters"
    );
    setEditorState(newEditorState);
    setAddedSkills((prev) => new Set(prev).add(skill));
  };

  const handleNextStep = () => {
    const nextStep =
      activeSubStep === "skills-overview"
        ? "skills-add"
        : "professional-summary";

    if (nextStep === "professional-summary") {
      saveSkillsToAPI(resumeData.skills);

      if (cameFromFinal) {
        localStorage.removeItem("cameFromFinal");
        setActiveSection("final-overview");
        navigate("/resume-final-part");
      } else {
        setActiveSection("professional-summary");
        navigate("/resume-form/professional-summary");
      }
    } else {
      setActiveSubStep(nextStep);
      navigate(`/resume-form/skills/${nextStep}`);
    }
  };

  const handlePrevStep = () => {
    const hideIntroTips = localStorage.getItem("hideIntroTips") === "true";

    if (activeSubStep === "skills-add") {
      if (localStorage.getItem("cameFromFinal") === "true") {
        localStorage.removeItem("cameFromFinal");
        navigate("/resume-final-part");
      } else if (hideIntroTips) {
        setActiveSection("education");
        navigate("/resume-form/education/educationsummary");
      } else {
        setActiveSubStep("skills-overview");
        navigate("/resume-form/skills/skills-overview");
      }
    } else {
      setActiveSection("education");
      navigate("/resume-form/education/educationsummary");
    }
  };

  const handleDontShowTips = () => {
    localStorage.setItem("hideIntroTips", "true");
    setShowIntro(false);
    setActiveSubStep("skills-add");
    navigate("/resume-form/skills/skills-add");
  };

  const handleChangeTemplateClick = () => {
    setIsTemplatePopupOpen(true);
  };

  const handleClosePopupTemplate = () => {
    setIsTemplatePopupOpen(false);
  };

  const handleSearch = () => {
    fetchSuggestions(searchTerm);
  };

  const fetchSuggestions = debounce(async (keyword) => {
    if (!keyword.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      setIsLoading(true);
      setError("");
      console.log("we are here");

      const response = await axiosInstance.post(baseUrl + skillAiSuggestions, {
        keyword,
      });

      const cleanedSuggestions =
        response.data.suggestions.map((skill) => skill.replace(/^"|"$/g, "")) ||
        [];

      setSuggestions(cleanedSuggestions);
    } catch (error) {
      setError(error.response?.data?.error || "Failed to fetch suggestions");
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  }, 500);

  const handleKeyCommand = (command, editorState) => {
    const newState = RichUtils.handleKeyCommand(editorState, command);
    if (newState) {
      setEditorState(newState);
      return "handled";
    }

    if (command === "backspace") {
      const contentState = editorState.getCurrentContent();
      const selectionState = editorState.getSelection();
      const currentBlock = contentState.getBlockForKey(
        selectionState.getStartKey()
      );
      const blockType = currentBlock.getType();
      const blockText = currentBlock.getText();

      if (
        (blockType === "unordered-list-item" ||
          blockType === "ordered-list-item") &&
        blockText.length === 1
      ) {
        const newEditorState = RichUtils.toggleBlockType(
          editorState,
          "unstyled"
        );
        setEditorState(newEditorState);
        return "handled";
      }
    }

    return "not-handled";
  };

return (
  <div className="skills-container">
    <PreviewModal
      isOpen={isPreviewOpen}
      onClose={() => setIsPreviewOpen(false)}
      resumeData={resumeData}
    />
    {activeSubStep === "skills-overview" && showIntro && (
      <div className="skills-introContainer">
        <div className="skills-intro">
          <div className="skills-introLeft">
             <GoBack
              sectionNumber="4"
              sectionName="Skills"
              onGoBack={handlePrevStep}
            />
            <h2 className="skills-heading">
              Next, let's take care of your <span>skills</span>
            </h2>
            <p className="skills-description">
              Add four to eight skills from your previous jobs relevant to the
              job you want. We'll suggest ones with keywords employers look
              for based on your title.
              <br />
              Don’t have previous experience in the job you’re applying for?
              Try adding some suggested skills to showcase your potential.
            </p>
            <p
              className="skills-noTips"
              onClick={handleDontShowTips}
              style={{ cursor: "pointer" }}
            >
              Don't show me tips anymore {">"}
            </p>
          </div>

          <div className="skills-introRight">
            <div className="skills-preview">
              {resumeData.selectedTemplate && (
                <img
                  src={
                    templates.find(
                      (t) => t.id === resumeData.selectedTemplate
                    )?.thumbnail || previewImg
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
        <div className="skills-buttons">
          <button
            className="skills-previewBtn"
            onClick={() => setIsPreviewOpen(true)}
          >
            Preview
          </button>
          <button className="skills-nextBtn" onClick={handleNextStep}>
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
              Next
            </button>
          </div>
        
      </div>
    )}

    {activeSubStep === "skills-add" && (
      <div className="skills-formContainer">
        <div className="skills-header">
          <GoBack
              sectionNumber="4"
              sectionName="Skills"
              onGoBack={handlePrevStep}
            />
          <h2 className="skills-title">
            Highlight relevant skills for the job you want
          </h2>
          <p className="skills-subtitle">
            Start with our expert recommendations by job title or pull the
            skills required from the job description.
          </p>
        </div>

        <div className="skills-content">
          <div className="skills-leftSection">
            <div className="skills-toolbar">
              <button
                onClick={() => toggleInlineStyle("BOLD")}
                className={
                  editorState.getCurrentInlineStyle().has("BOLD")
                    ? "active"
                    : ""
                }
              >
                <FaBold />
              </button>

              <button
                onClick={() => toggleInlineStyle("ITALIC")}
                className={
                  editorState.getCurrentInlineStyle().has("ITALIC")
                    ? "active"
                    : ""
                }
              >
                <FaItalic />
              </button>

              <button
                onClick={() => toggleInlineStyle("UNDERLINE")}
                className={
                  editorState.getCurrentInlineStyle().has("UNDERLINE")
                    ? "active"
                    : ""
                }
              >
                <FaUnderline />
              </button>

              <button
                onClick={() => toggleBlockType("unordered-list-item")}
                className={
                  RichUtils.getCurrentBlockType(editorState) ===
                  "unordered-list-item"
                    ? "active"
                    : ""
                }
              >
                <FaListUl />
              </button>

              <button
                onClick={() => toggleBlockType("ordered-list-item")}
                className={
                  RichUtils.getCurrentBlockType(editorState) ===
                  "ordered-list-item"
                    ? "active"
                    : ""
                }
              >
                <FaListOl />
              </button>

              <button onClick={handleUndo}>
                <FaUndo />
              </button>

              <button onClick={handleRedo}>
                <FaRedo />
              </button>
            </div>

            <p className="addSkills">Add your Skills</p>
            <div className="skills-editorContent">
              <Editor
                editorState={editorState}
                onChange={setEditorState}
                handleKeyCommand={handleKeyCommand}
                ref={editorRef}
              />
            </div>
            <button className="skills-enhanceAI">Enhance with AI</button>
          </div>

          <div className="skills-rightSection">
            <h3 className="skills-suggestionsHeading">
              Add phrases just by clicking
            </h3>
            <div className="skill_searchContainer">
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
            {error && <div className="error-message">{error}</div>}
            <div className="skills-suggestionList">
              {(suggestions || []).map((skill, index) => (
                <div key={index} className="skills-suggestionItem">
                  <button
                    className="skills-addButton"
                    onClick={() => insertSkill(skill)}
                    disabled={addedSkills.has(skill)}
                  >
                    Add
                  </button>
                  <p className="skills-suggestionText">{skill}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Buttons for Desktop */}
        <div className="skills-buttons">
          <button
            className="skills-previewBtn"
            onClick={() => setIsPreviewOpen(true)}
          >
            Preview
          </button>
          <button className="skills-nextBtn" onClick={handleNextStep}>
            Next: Professional Summary
          </button>
        </div>
        {/* Bottom Bar for Mobile */}
       <div className="WorkHistory_bottomBar">
            <button
              className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
              onClick={handleNextStep}
              type="button"
            >
               Next: Professional Summary
            </button>
          </div>
      </div>
    )}
  </div>
);
};

export default Skills;