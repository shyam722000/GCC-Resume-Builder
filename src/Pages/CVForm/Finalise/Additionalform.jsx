import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Additonalform.css";
import closeicon from "../../../IMAGES/close.png";
import language from "../../../IMAGES/language.png";
import puzzle from "../../../IMAGES/puzzle.png";
import link from "../../../IMAGES/link.png";
import trophy from "../../../IMAGES/trophy.png";
import certificateIcon from "../../../IMAGES/certificate.png";
import linkicon from "../../../IMAGES/link-2.png";
import resumeImage from "../../../IMAGES/landing/cv.jpg";
import { ResumeContext } from "../../../context/ResumeContext";
import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import TemplatePopup from "../ChangeTemplate/Templatepopup";
import projecticon from "../../../IMAGES/project.png";
import {
  Editor,
  EditorState,
  RichUtils,
  convertToRaw,
  convertFromRaw,
} from "draft-js";
import "draft-js/dist/Draft.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBold,
  faItalic,
  faUnderline,
  faListUl,
  faListOl,
  faUndo,
  faRedo,
} from "@fortawesome/free-solid-svg-icons";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";
import GoBack from "../../../components/Goback/Goback";


function Additionalform({ setActiveSection, setActiveSubStep }) {
  const [expandedSection, setExpandedSection] = useState(null);
  const [isTemplatePopupOpen, setIsTemplatePopupOpen] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [projectActiveStyles, setProjectActiveStyles] = useState([]);
  const [projectActiveBlockTypes, setProjectActiveBlockTypes] = useState([]);
  const [customActiveStyles, setCustomActiveStyles] = useState([]);
  const [customActiveBlockTypes, setCustomActiveBlockTypes] = useState([]);
  const [awardsEditorState, setAwardsEditorState] = useState(
    EditorState.createEmpty()
  );
  const [awardsActiveStyles, setAwardsActiveStyles] = useState({
    bold: false,
    italic: false,
    underline: false,
  });
  const [awardsActiveBlockType, setAwardsActiveBlockType] =
    useState("unstyled");
  const [certificationsEditorState, setCertificationsEditorState] = useState(
    EditorState.createEmpty()
  );
  const [certificationsActiveStyles, setCertificationsActiveStyles] = useState({
    bold: false,
    italic: false,
    underline: false,
  });
  const [certificationsActiveBlockType, setCertificationsActiveBlockType] =
    useState("unstyled");

  const {
    resumeData,
    setResumeData,
    updateLanguages,
    updateHobbies,
    updateAwards,
    updateCertifications,
    updateWebsitescontext,
    updateCustomSectionsContext,
    updateProjectsContext,
  } = useContext(ResumeContext);
  const navigate = useNavigate();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const [cameFromFinal, setCameFromFinal] = useState(
    localStorage.getItem("cameFromFinal") === "true"
  );

  console.log("additional:", cameFromFinal);

  const [projects, setProjects] = useState(() => {
    return resumeData.projects && resumeData.projects.length > 0
      ? resumeData.projects
      : [{ name: "", description: "" }];
  });

  const [languages, setLanguages] = useState(() => {
    return resumeData.languages && resumeData.languages.length > 0
      ? resumeData.languages
      : [{ language: "", proficiency: "" }];
  });

  const [websites, setWebsites] = useState(() => {
    return resumeData.websites && resumeData.websites.length > 0
      ? resumeData.websites
      : [""];
  });

  const [customSections, setCustomSections] = useState(
    resumeData.customSections || [{ title: "", description: "" }]
  );

  const [hobbies, setHobbies] = useState(() => {
    return resumeData.hobbies && resumeData.hobbies.length > 0
      ? resumeData.hobbies
      : [""];
  });

  const [awards, setAwards] = useState(() => {
    return resumeData.awards && resumeData.awards.blocks
      ? resumeData.awards
      : { blocks: [], entityMap: {} };
  });

  const [certifications, setCertifications] = useState(() => {
    return resumeData.certifications && resumeData.certifications.blocks
      ? resumeData.certifications
      : { blocks: [], entityMap: {} };
  });

  const [editorState, setEditorState] = useState(() => {
    return projects.map((project) =>
      project.description
        ? EditorState.createWithContent(
            convertFromRaw(JSON.parse(project.description))
          )
        : EditorState.createEmpty()
    );
  });

  const [customSectionsEditorState, setCustomSectionsEditorState] = useState(
    customSections.map((section) =>
      section.description
        ? EditorState.createWithContent(
            convertFromRaw(JSON.parse(section.description))
          )
        : EditorState.createEmpty()
    )
  );

  // Initialize awards editor state from resumeData.awards
  useEffect(() => {
    if (resumeData.awards && resumeData.awards.blocks?.length > 0) {
      try {
        const contentState = convertFromRaw(resumeData.awards);
        setAwardsEditorState(EditorState.createWithContent(contentState));
      } catch (error) {
        console.error("Error initializing awards editor:", error);
        setAwardsEditorState(EditorState.createEmpty());
      }
    } else {
      setAwardsEditorState(EditorState.createEmpty());
    }
    setAwardsActiveStyles({ bold: false, italic: false, underline: false });
    setAwardsActiveBlockType("unstyled");
  }, []);

  // Initialize certifications editor state from resumeData.certifications
  useEffect(() => {
    if (
      resumeData.certifications &&
      resumeData.certifications.blocks?.length > 0
    ) {
      try {
        const contentState = convertFromRaw(resumeData.certifications);
        setCertificationsEditorState(
          EditorState.createWithContent(contentState)
        );
      } catch (error) {
        console.error("Error initializing certifications editor:", error);
        setCertificationsEditorState(EditorState.createEmpty());
      }
    } else {
      setCertificationsEditorState(EditorState.createEmpty());
    }
    setCertificationsActiveStyles({
      bold: false,
      italic: false,
      underline: false,
    });
    setCertificationsActiveBlockType("unstyled");
  }, []);

  // Sync states with resumeData
  useEffect(() => {
    if (resumeData.websites && resumeData.websites.length > 0) {
      setWebsites(resumeData.websites);
    } else {
      setWebsites([""]);
    }
  }, [resumeData.websites]);

  useEffect(() => {
    if (resumeData.languages && resumeData.languages.length > 0) {
      setLanguages(resumeData.languages);
    } else {
      setLanguages([{ language: "", proficiency: "" }]);
    }
  }, [resumeData.languages]);

  useEffect(() => {
    if (resumeData.hobbies && resumeData.hobbies.length > 0) {
      setHobbies(resumeData.hobbies);
    } else {
      setHobbies([""]);
    }
  }, [resumeData.hobbies]);

  useEffect(() => {
    if (resumeData.certifications && resumeData.certifications.blocks) {
      setCertifications(resumeData.certifications);
    } else {
      setCertifications({ blocks: [], entityMap: {} });
    }
  }, [resumeData.certifications]);

  useEffect(() => {
    if (resumeData.customSections) {
      setCustomSections(resumeData.customSections);
    }
  }, [resumeData.customSections]);

  useEffect(() => {
    if (resumeData.projects) {
      setProjects(resumeData.projects);
    }
  }, [resumeData.projects]);

  // Fetch templates
  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);
  }, []);

  // Sync editor states
  useEffect(() => {
    setCustomSectionsEditorState((prevEditors) => {
      if (prevEditors.length !== customSections.length) {
        return customSections.map((section, index) =>
          section.description
            ? EditorState.createWithContent(
                convertFromRaw(JSON.parse(section.description))
              )
            : prevEditors[index] || EditorState.createEmpty()
        );
      }
      return prevEditors;
    });
  }, [customSections]);

  useEffect(() => {
    setEditorState((prevEditors) => {
      if (prevEditors.length !== projects.length) {
        return projects.map((project, index) =>
          project.description
            ? EditorState.createWithContent(
                convertFromRaw(JSON.parse(project.description))
              )
            : EditorState.createEmpty()
        );
      }
      return prevEditors;
    });
  }, [projects]);

  const handleProjectEditorFocus = (index) => {
    setEditorState((prevState) => {
      const updatedEditors = [...prevState];
      const currentEditor = updatedEditors[index];
      const selection = currentEditor.getSelection();
      // Only move selection to end if the editor is empty or cursor is not already positioned
      if (
        !selection.hasFocus ||
        currentEditor.getCurrentContent().getPlainText().length === 0
      ) {
        updatedEditors[index] = EditorState.moveSelectionToEnd(currentEditor);
      }
      return updatedEditors;
    });
  };

  const handleEditorChange = (index, newState) => {
    setEditorState((prevEditorStates) => {
      const updatedEditors = [...prevEditorStates];
      updatedEditors[index] = newState;
      return updatedEditors;
    });

    setProjects((prevProjects) => {
      const updatedProjects = [...prevProjects];
      updatedProjects[index].description = JSON.stringify(
        convertToRaw(newState.getCurrentContent())
      );
      updateProjectsContext(updatedProjects);
      return updatedProjects;
    });

    const selection = newState.getSelection();
    const currentContent = newState.getCurrentContent();
    const currentStyle = currentContent
      .getBlockForKey(selection.getStartKey())
      .getInlineStyleAt(selection.getStartOffset());
    const blockType = currentContent
      .getBlockForKey(selection.getStartKey())
      .getType();

    setProjectActiveStyles((prevStyles) => {
      const updatedStyles = [...prevStyles];
      updatedStyles[index] = {
        bold: currentStyle.has("BOLD"),
        italic: currentStyle.has("ITALIC"),
        underline: currentStyle.has("UNDERLINE"),
      };
      return updatedStyles;
    });
    setProjectActiveBlockTypes((prevTypes) => {
      const updatedTypes = [...prevTypes];
      updatedTypes[index] = blockType;
      return updatedTypes;
    });

    // Debugging logs
    console.log(
      `Project ${index} Editor State:`,
      newState.getCurrentContent().getPlainText()
    );
    console.log(`Cursor Position:`, {
      anchorOffset: selection.getAnchorOffset(),
      focusOffset: selection.getFocusOffset(),
      hasFocus: selection.hasFocus,
    });
  };

  const toggleInlineStyle = (index, style) => {
    handleEditorChange(
      index,
      RichUtils.toggleInlineStyle(editorState[index], style)
    );
  };

  const toggleBlockType = (index, type) => {
    handleEditorChange(
      index,
      RichUtils.toggleBlockType(editorState[index], type)
    );
  };

  const handleUndo = (index) => {
    handleEditorChange(index, EditorState.undo(editorState[index]));
  };

  const handleRedo = (index) => {
    handleEditorChange(index, EditorState.redo(editorState[index]));
  };

  // Custom sections
  const handleCustomSectionTitleChange = (index, value) => {
    const updatedSections = [...customSections];
    updatedSections[index].title = value;
    setCustomSections(updatedSections);
    updateCustomSectionsContext(updatedSections);
  };

  const handleCustomeEditorChange = (index, newState) => {
    setCustomSectionsEditorState((prevState) => {
      const updatedEditors = [...prevState];
      updatedEditors[index] = newState;
      return updatedEditors;
    });

    setCustomSections((prevSections) => {
      const updatedSections = [...prevSections];
      updatedSections[index] = {
        ...updatedSections[index],
        description: JSON.stringify(convertToRaw(newState.getCurrentContent())),
      };
      updateCustomSectionsContext(updatedSections);
      return updatedSections;
    });

    const selection = newState.getSelection();
    const currentContent = newState.getCurrentContent();
    const currentStyle = currentContent
      .getBlockForKey(selection.getStartKey())
      .getInlineStyleAt(selection.getStartOffset());
    const blockType = currentContent
      .getBlockForKey(selection.getStartKey())
      .getType();

    setCustomActiveStyles((prevStyles) => {
      const updatedStyles = [...prevStyles];
      updatedStyles[index] = {
        bold: currentStyle.has("BOLD"),
        italic: currentStyle.has("ITALIC"),
        underline: currentStyle.has("UNDERLINE"),
      };
      return updatedStyles;
    });
    setCustomActiveBlockTypes((prevTypes) => {
      const updatedTypes = [...prevTypes];
      updatedTypes[index] = blockType;
      return updatedTypes;
    });
  };

  const handleEditorFocus = (index) => {
    setCustomSectionsEditorState((prevState) => {
      const updatedEditors = [...prevState];
      updatedEditors[index] = EditorState.moveSelectionToEnd(
        updatedEditors[index]
      );
      return updatedEditors;
    });
  };

  const addCustomSection = () => {
    setCustomSections((prevSections) => {
      const updatedSections = [...prevSections, { title: "", description: "" }];
      setCustomSectionsEditorState((prevEditors) => [
        ...prevEditors,
        EditorState.createEmpty(),
      ]);
      return updatedSections;
    });
  };

  const removeCustomSection = (index) => {
    const updatedSections = customSections.filter((_, i) => i !== index);
    setCustomSections(updatedSections);
    setCustomSectionsEditorState((prevEditors) =>
      prevEditors.filter((_, i) => i !== index)
    );
    updateCustomSectionsContext(updatedSections);
  };

  const toggleInlineStyleCust = (index, style) => {
    handleCustomeEditorChange(
      index,
      RichUtils.toggleInlineStyle(customSectionsEditorState[index], style)
    );
  };

  const toggleBlockTypeCust = (index, type) => {
    handleCustomeEditorChange(
      index,
      RichUtils.toggleBlockType(customSectionsEditorState[index], type)
    );
  };

  // Awards
  const handleAwardsEditorChange = (newState) => {
    setAwardsEditorState(newState);
    const contentState = convertToRaw(newState.getCurrentContent());
    setAwards(contentState);
    updateAwards(contentState);

    const selection = newState.getSelection();
    const currentContent = newState.getCurrentContent();
    const currentStyle = currentContent
      .getBlockForKey(selection.getStartKey())
      .getInlineStyleAt(selection.getStartOffset());
    const blockType = currentContent
      .getBlockForKey(selection.getStartKey())
      .getType();

    setAwardsActiveStyles({
      bold: currentStyle.has("BOLD"),
      italic: currentStyle.has("ITALIC"),
      underline: currentStyle.has("UNDERLINE"),
    });
    setAwardsActiveBlockType(blockType);
  };

  const removeAward = () => {
    setAwards({ blocks: [], entityMap: {} });
    setAwardsEditorState(EditorState.createEmpty());
    setAwardsActiveStyles({ bold: false, italic: false, underline: false });
    setAwardsActiveBlockType("unstyled");
    updateAwards({ blocks: [], entityMap: {} });
  };

  const toggleInlineStyleAwards = (style) => {
    const newEditorState = RichUtils.toggleInlineStyle(
      awardsEditorState,
      style
    );
    handleAwardsEditorChange(newEditorState);
  };

  const toggleBlockTypeAwards = (type) => {
    const newEditorState = RichUtils.toggleBlockType(awardsEditorState, type);
    handleAwardsEditorChange(newEditorState);
  };

  const handleUndoAwards = () => {
    const newEditorState = EditorState.undo(awardsEditorState);
    handleAwardsEditorChange(newEditorState);
  };

  const handleRedoAwards = () => {
    const newEditorState = EditorState.redo(awardsEditorState);
    handleAwardsEditorChange(newEditorState);
  };

  const handleAwardsEditorFocus = () => {
    setAwardsEditorState((prevState) =>
      EditorState.moveSelectionToEnd(prevState)
    );
  };

  // Certifications
  const handleCertificationsEditorChange = (newState) => {
    setCertificationsEditorState(newState);
    const contentState = convertToRaw(newState.getCurrentContent());
    setCertifications(contentState);
    updateCertifications(contentState);

    const selection = newState.getSelection();
    const currentContent = newState.getCurrentContent();
    const currentStyle = currentContent
      .getBlockForKey(selection.getStartKey())
      .getInlineStyleAt(selection.getStartOffset());
    const blockType = currentContent
      .getBlockForKey(selection.getStartKey())
      .getType();

    setCertificationsActiveStyles({
      bold: currentStyle.has("BOLD"),
      italic: currentStyle.has("ITALIC"),
      underline: currentStyle.has("UNDERLINE"),
    });
    setCertificationsActiveBlockType(blockType);
  };

  const removeCertification = () => {
    setCertifications({ blocks: [], entityMap: {} });
    setCertificationsEditorState(EditorState.createEmpty());
    setCertificationsActiveStyles({
      bold: false,
      italic: false,
      underline: false,
    });
    setCertificationsActiveBlockType("unstyled");
    updateCertifications({ blocks: [], entityMap: {} });
  };

  const toggleInlineStyleCertifications = (style) => {
    const newEditorState = RichUtils.toggleInlineStyle(
      certificationsEditorState,
      style
    );
    handleCertificationsEditorChange(newEditorState);
  };

  const toggleBlockTypeCertifications = (type) => {
    const newEditorState = RichUtils.toggleBlockType(
      certificationsEditorState,
      type
    );
    handleCertificationsEditorChange(newEditorState);
  };

  const handleUndoCertifications = () => {
    const newEditorState = EditorState.undo(certificationsEditorState);
    handleCertificationsEditorChange(newEditorState);
  };

  const handleRedoCertifications = () => {
    const newEditorState = EditorState.redo(certificationsEditorState);
    handleCertificationsEditorChange(newEditorState);
  };

  const handleCertificationsEditorFocus = () => {
    setCertificationsEditorState((prevState) =>
      EditorState.moveSelectionToEnd(prevState)
    );
  };

  // Other functions
  const addProject = () => {
    setProjects((prevProjects) => {
      const updatedProjects = [...prevProjects, { name: "", description: "" }];
      updateProjectsContext(updatedProjects);
      return updatedProjects;
    });

    setEditorState((prevEditors) => [
      ...prevEditors,
      EditorState.createEmpty(),
    ]);

    // Initialize styles and block types for the new project
    setProjectActiveStyles((prevStyles) => [
      ...prevStyles,
      { bold: false, italic: false, underline: false },
    ]);
    setProjectActiveBlockTypes((prevTypes) => [...prevTypes, "unstyled"]);
  };

  const handleProjectNameChange = (index, value) => {
    const updatedProjects = [...projects];
    updatedProjects[index].name = value;
    setProjects(updatedProjects);
    updateProjectsContext(updatedProjects);
  };

  const removeProject = (index) => {
    const updatedProjects = projects.filter((_, i) => i !== index);
    setProjects(updatedProjects);
    setEditorState((prevEditors) => prevEditors.filter((_, i) => i !== index));
    updateProjectsContext(updatedProjects);
  };

  const addWebsite = () => {
    setWebsites([...websites, ""]);
  };

  const handleWebsiteChange = (index, value) => {
    const updatedWebsites = [...websites];
    updatedWebsites[index] = value;
    setWebsites(updatedWebsites);
    updateWebsitescontext(updatedWebsites);
  };

  const removeWebsite = (index) => {
    const updatedWebsites = websites.filter((_, i) => i !== index);
    setWebsites(updatedWebsites);
  };

  const handleHobbyChange = (index, value) => {
    const updatedHobbies = [...hobbies];
    updatedHobbies[index] = value;
    setHobbies(updatedHobbies);
    updateHobbies(updatedHobbies);
  };

  const addHobby = () => {
    const updatedHobbies = [...hobbies, ""];
    setHobbies(updatedHobbies);
    updateHobbies(updatedHobbies);
  };

  const removeHobby = (indexToRemove) => {
    const updatedHobbies = hobbies.filter(
      (_, index) => index !== indexToRemove
    );
    setHobbies(updatedHobbies);
    updateHobbies(updatedHobbies);
  };

  const addLanguage = () => {
    const updatedLanguages = [...languages, { language: "", proficiency: "" }];
    setLanguages(updatedLanguages);
    updateLanguages(updatedLanguages);
  };

  const removeLanguage = (indexToRemove) => {
    const updatedLanguages = languages.filter(
      (_, index) => index !== indexToRemove
    );
    setLanguages(updatedLanguages);
    updateLanguages(updatedLanguages);
  };

  const handleInputChange = (index, field, value) => {
    const updatedLanguages = [...languages];
    updatedLanguages[index][field] = value;
    setLanguages(updatedLanguages);
    updateLanguages(updatedLanguages);
  };

  const handleChangeTemplateClick = () => {
    setIsTemplatePopupOpen(true);
  };

  const handleClosePopupTemplate = () => {
    setIsTemplatePopupOpen(false);
  };

  const toggleExpand = (section) => {
    if (section === "project" && projects.length === 0) {
      // Automatically add a project if none exist when expanding the section
      addProject();
    }
    if (section === "custom" && customSections.length === 0) {
      // Automatically add a custom section if none exist when expanding the section
      addCustomSection();
    }
    setExpandedSection(expandedSection === section ? null : section);
  };

  const handleGoBack = () => {
    if (localStorage.getItem("cameFromFinal") === "true") {
      localStorage.removeItem("cameFromFinal");
      navigate("/resume-final-part");
    } else {
      setActiveSubStep("new");
      navigate("/resume-form/finalize/new");
    }
  };

  const handleSaveAndNext = () => {
    if (localStorage.getItem("cameFromFinal") === "true") {
      navigate("/resume-final-part");
      localStorage.removeItem("cameFromFinal");
    } else {
      navigate("/resume-final-part/Resume-ready");
    }
  };

  // Sync project styles
  useEffect(() => {
    setProjectActiveStyles(
      projects.map(() => ({ bold: false, italic: false, underline: false }))
    );
    setProjectActiveBlockTypes(projects.map(() => "unstyled"));
  }, [projects.length]);

  useEffect(() => {
    setCustomActiveStyles(
      customSections.map(() => ({
        bold: false,
        italic: false,
        underline: false,
      }))
    );
    setCustomActiveBlockTypes(customSections.map(() => "unstyled"));
  }, [customSections.length]);

  useEffect(() => {
    console.log("resumeData on page load:", resumeData);
    console.log("resumeData.projects on page load:", resumeData.projects);
  }, []);

  return (
    <div className="additional-form-container">
      <div className="additional-form-content">
        <div className="additional-form-left">
          {/* <div className="additional-form-goback"> */}
             <GoBack
              sectionNumber="6"
              sectionName="Addition Sections"
              onGoBack={handleGoBack}
            />
          {/* </div> */}

          <div className="additional-form-heading">
            <div className="additional-form-heading-main">
              <p>Would you like to add any of these sections to your CV?</p>
            </div>
            <div className="additional-form-sub-title">
              <p>
                This is an opportunity to highlight qualifications that don't
                fit into standard resume sections.
              </p>
            </div>
          </div>

          <div className="additonal-form-items">
            <div
              className={`additional-language-form ${
                expandedSection === "languages" ? "expanded" : ""
              }`}
            >
              <div
                className="additional-form-heder-main"
                onClick={() => toggleExpand("languages")}
              >
                <div className="additional-form-icon">
                  <img src={language} alt="" />
                </div>
                <div className="additional-form-item-content">
                  <div className="additional-form-item-title">
                    <p>Languages</p>
                  </div>
                  <div className="additional-form-item-sub-title">
                    <p>
                      If you are proficient in one or more languages, mention
                      them in this section.
                    </p>
                  </div>
                </div>
              </div>
              {expandedSection === "languages" && (
                <div className="additional-form-expanded-content">
                  {languages.map((lang, index) => (
                    <div
                      className="additional-form-expanded-input-language-main"
                      key={index}
                    >
                      <div className="additional-form-expanded-input-language">
                        <div className="additional-form-expanded-input-language-title">
                          <p>Language</p>
                        </div>
                        <div className="additional-form-expanded-input-box-language">
                          <input
                            type="text"
                            value={lang.language}
                            placeholder="eg: English"
                            onChange={(e) =>
                              handleInputChange(
                                index,
                                "language",
                                e.target.value
                              )
                            }
                          />
                        </div>
                      </div>

                      <div className="additional-form-expanded-input-language">
                        <div className="additional-form-expanded-input-language-title">
                          <p>Level</p>
                        </div>

                        <div className="additional-form-expanded-input-box-language">
                          <select
                            className="language-proficiency-select"
                            value={lang.proficiency}
                            onChange={(e) =>
                              handleInputChange(
                                index,
                                "proficiency",
                                e.target.value
                              )
                            }
                          >
                            <option value="">Select Proficiency Level</option>
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Fluent">Fluent</option>
                            <option value="Native">Native</option>
                          </select>
                        </div>
                      </div>

                      <div
                        className="close-btn"
                        onClick={() => removeLanguage(index)}
                      >
                        <img src={closeicon} alt="" />
                      </div>
                    </div>
                  ))}
                  <div className="additional-form-expanded-language-add-remove-save-btn">
                    <div
                      className="additional-form-expanded-language-add"
                      onClick={addLanguage}
                    >
                      <p>Add New Language</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`additional-add-your-own-form ${
                expandedSection === "project" ? "expanded" : ""
              }`}
            >
              <div
                className="additional-form-heder-main"
                onClick={() => toggleExpand("project")}
              >
                <div className="additional-form-icon">
                  <img src={projecticon} alt="" />
                </div>
                <div className="additional-form-item-content">
                  <div className="additional-form-item-title">
                    <p>Projects</p>
                  </div>
                  <div className="additional-form-item-sub-title">
                    <p>
                      Use this space to build a custom section, and make it your
                      own.
                    </p>
                  </div>
                </div>
              </div>

              {expandedSection === "project" && (
                <div className="additional-form-expanded-content">
                  {projects.map((project, index) => (
                    <div
                      key={index}
                      className="additional-form-expanded-input-custom-main"
                    >
                      <div className="additional-form-expanded-input-custom-title">
                        <input
                          className="additional-form-expanded-input-hobbies-custom-input"
                          value={project.name}
                          onChange={(e) =>
                            handleProjectNameChange(index, e.target.value)
                          }
                          placeholder="eg:handwritten digit recognition"
                        />
                        <div
                          className="close-btn-hobby"
                          onClick={() => removeProject(index)}
                        >
                          <img src={closeicon} alt="Remove" />
                        </div>
                      </div>
                      <div className="additional-form-expanded-input-custom-text-area-main">
                        <div className="protoolbar">
                          <button
                            className={
                              projectActiveStyles[index]?.bold ? "active" : ""
                            }
                            onClick={() => toggleInlineStyle(index, "BOLD")}
                          >
                            <FontAwesomeIcon icon={faBold} />
                          </button>
                          <button
                            className={
                              projectActiveStyles[index]?.italic ? "active" : ""
                            }
                            onClick={() => toggleInlineStyle(index, "ITALIC")}
                          >
                            <FontAwesomeIcon icon={faItalic} />
                          </button>
                          <button
                            className={
                              projectActiveStyles[index]?.underline
                                ? "active"
                                : ""
                            }
                            onClick={() =>
                              toggleInlineStyle(index, "UNDERLINE")
                            }
                          >
                            <FontAwesomeIcon icon={faUnderline} />
                          </button>
                          <button
                            className={
                              projectActiveBlockTypes[index] ===
                              "unordered-list-item"
                                ? "active"
                                : ""
                            }
                            onClick={() =>
                              toggleBlockType(index, "unordered-list-item")
                            }
                          >
                            <FontAwesomeIcon icon={faListUl} />
                          </button>
                          <button
                            className={
                              projectActiveBlockTypes[index] ===
                              "ordered-list-item"
                                ? "active"
                                : ""
                            }
                            onClick={() =>
                              toggleBlockType(index, "ordered-list-item")
                            }
                          >
                            <FontAwesomeIcon icon={faListOl} />
                          </button>
                          <button onClick={() => handleUndo(index)}>
                            <FontAwesomeIcon icon={faUndo} />
                          </button>
                          <button onClick={() => handleRedo(index)}>
                            <FontAwesomeIcon icon={faRedo} />
                          </button>
                        </div>
                        <div className="proeditor-container">
                          <Editor
                            editorState={
                              editorState[index] || EditorState.createEmpty()
                            }
                            onChange={(newState) =>
                              handleEditorChange(index, newState)
                            }
                            onFocus={() => handleProjectEditorFocus(index)}
                            placeholder="• Model Development: Designed and trained deep learning models (e.g., CNNs) for accurate handwritten digit recognition using datasets like MNIST.

• Data Preprocessing: Implemented techniques such as normalization, augmentation, and feature extraction to enhance model performance.
"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <div className="additional-form-expanded-language-add-remove-save-btn">
                    <div
                      onClick={addProject}
                      className="additional-form-expanded-hobby-add"
                    >
                      <p>Add Project</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`additional-hobbies-form ${
                expandedSection === "hobbies" ? "expanded" : ""
              }`}
            >
              <div
                className="additional-form-heder-main"
                onClick={() => toggleExpand("hobbies")}
              >
                <div className="additional-form-icon">
                  <img src={puzzle} alt="" />
                </div>
                <div className="additional-form-item-content">
                  <div className="additional-form-item-title">
                    <p>Hobbies and Interests</p>
                  </div>
                  <div className="additional-form-item-sub-title">
                    <p>
                      Show that you're a well-rounded individual! This
                      highlights your ability to balance different aspects of
                      your life.
                    </p>
                  </div>
                </div>
              </div>

              {expandedSection === "hobbies" && (
                <div className="additional-form-expanded-content">
                  {hobbies.map((hobby, index) => (
                    <div
                      key={index}
                      className="additional-form-expanded-input-hobbies-main"
                    >
                      <input
                        type="text"
                        className="additional-form-expanded-input-hobbies-custom-input"
                        value={hobby}
                        onChange={(e) =>
                          handleHobbyChange(index, e.target.value)
                        }
                      />
                      <div
                        className="close-btn-hobby"
                        onClick={() => removeHobby(index)}
                      >
                        <img src={closeicon} alt="" />
                      </div>
                    </div>
                  ))}
                  <div className="additional-form-expanded-language-add-remove-save-btn">
                    <div
                      onClick={addHobby}
                      className="additional-form-expanded-hobby-add"
                    >
                      Add another
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`additional-awards-form ${
                expandedSection === "awards" ? "expanded" : ""
              }`}
            >
              <div
                className="additional-form-heder-main"
                onClick={() => toggleExpand("awards")}
              >
                <div className="additional-form-icon">
                  <img src={trophy} alt="" />
                </div>
                <div className="additional-form-item-content">
                  <div className="additional-form-item-title">
                    <p>Awards, Accomplishments, and Honours</p>
                  </div>
                  <div className="additional-form-item-sub-title">
                    <p>
                      Did you receive awards, exceed targets, earn a leadership
                      role or achieve recognition of some sort? Make them shine
                      in this section.
                    </p>
                  </div>
                </div>
              </div>
              {expandedSection === "awards" && (
                <div className="additional-form-expanded-content">
                  <div className="additional-form-expanded-input-awards-main">
                    <div className="additional-form-expanded-input-awards-text-area-main">
                      <div className="awardstoolbar">
                        <button
                          className={awardsActiveStyles.bold ? "active" : ""}
                          onClick={() => toggleInlineStyleAwards("BOLD")}
                        >
                          <FontAwesomeIcon icon={faBold} />
                        </button>
                        <button
                          className={awardsActiveStyles.italic ? "active" : ""}
                          onClick={() => toggleInlineStyleAwards("ITALIC")}
                        >
                          <FontAwesomeIcon icon={faItalic} />
                        </button>
                        <button
                          className={
                            awardsActiveStyles.underline ? "active" : ""
                          }
                          onClick={() => toggleInlineStyleAwards("UNDERLINE")}
                        >
                          <FontAwesomeIcon icon={faUnderline} />
                        </button>
                        <button
                          className={
                            awardsActiveBlockType === "unordered-list-item"
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            toggleBlockTypeAwards("unordered-list-item")
                          }
                        >
                          <FontAwesomeIcon icon={faListUl} />
                        </button>
                        <button
                          className={
                            awardsActiveBlockType === "ordered-list-item"
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            toggleBlockTypeAwards("ordered-list-item")
                          }
                        >
                          <FontAwesomeIcon icon={faListOl} />
                        </button>
                        <button onClick={() => handleUndoAwards()}>
                          <FontAwesomeIcon icon={faUndo} />
                        </button>
                        <button onClick={() => handleRedoAwards()}>
                          <FontAwesomeIcon icon={faRedo} />
                        </button>
                      </div>
                      <div className="proeditor-container">
                        <Editor
                          editorState={awardsEditorState}
                          onChange={(newState) =>
                            handleAwardsEditorChange(newState)
                          }
                          onFocus={() => handleAwardsEditorFocus()}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`additional-certifications-form ${
                expandedSection === "certifications" ? "expanded" : ""
              }`}
            >
              <div
                className="additional-form-heder-main"
                onClick={() => toggleExpand("certifications")}
              >
                <div className="additional-form-icon">
                  <img src={certificateIcon} alt="" />
                </div>
                <div className="additional-form-item-content">
                  <div className="additional-form-item-title">
                    <p>Certifications and Licenses</p>
                  </div>
                  <div className="additional-form-item-sub-title">
                    <p>
                      Elevate your resume with noteworthy credentials that prove
                      you are an expert in your field.
                    </p>
                  </div>
                </div>
              </div>
              {expandedSection === "certifications" && (
                <div className="additional-form-expanded-content">
                  <div className="additional-form-expanded-input-certification-main">
                    <div className="additional-form-expanded-input-custom-text-area-main">
                      <div className="certificationstoolbar">
                        <button
                          className={
                            certificationsActiveStyles.bold ? "active" : ""
                          }
                          onClick={() =>
                            toggleInlineStyleCertifications("BOLD")
                          }
                        >
                          <FontAwesomeIcon icon={faBold} />
                        </button>
                        <button
                          className={
                            certificationsActiveStyles.italic ? "active" : ""
                          }
                          onClick={() =>
                            toggleInlineStyleCertifications("ITALIC")
                          }
                        >
                          <FontAwesomeIcon icon={faItalic} />
                        </button>
                        <button
                          className={
                            certificationsActiveStyles.underline ? "active" : ""
                          }
                          onClick={() =>
                            toggleInlineStyleCertifications("UNDERLINE")
                          }
                        >
                          <FontAwesomeIcon icon={faUnderline} />
                        </button>
                        <button
                          className={
                            certificationsActiveBlockType ===
                            "unordered-list-item"
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            toggleBlockTypeCertifications("unordered-list-item")
                          }
                        >
                          <FontAwesomeIcon icon={faListUl} />
                        </button>
                        <button
                          className={
                            certificationsActiveBlockType ===
                            "ordered-list-item"
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            toggleBlockTypeCertifications("ordered-list-item")
                          }
                        >
                          <FontAwesomeIcon icon={faListOl} />
                        </button>
                        <button onClick={() => handleUndoCertifications()}>
                          <FontAwesomeIcon icon={faUndo} />
                        </button>
                        <button onClick={() => handleRedoCertifications()}>
                          <FontAwesomeIcon icon={faRedo} />
                        </button>
                      </div>
                      <div className="proeditor-container">
                        <Editor
                          editorState={certificationsEditorState}
                          onChange={(newState) =>
                            handleCertificationsEditorChange(newState)
                          }
                          onFocus={() => handleCertificationsEditorFocus()}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`additional-websites-form ${
                expandedSection === "websites" ? "expanded" : ""
              }`}
            >
              <div
                className="additional-form-heder-main"
                onClick={() => toggleExpand("websites")}
              >
                <div className="additional-form-icon">
                  <img src={linkicon} alt="" />
                </div>
                <div className="additional-form-item-content">
                  <div className="additional-form-item-title">
                    <p>Websites and Social Links</p>
                  </div>
                  <div className="additional-form-item-sub-title">
                    <p>
                      Include a direct link to your portfolio or samples of your
                      work for an added boost. Let your skills speak for
                      themselves!
                    </p>
                  </div>
                </div>
              </div>

              {expandedSection === "websites" && (
                <div className="additional-form-expanded-content">
                  {websites.map((website, index) => (
                    <div
                      key={index}
                      className="additional-form-expanded-input-website-main"
                    >
                      <input
                        className="additional-form-expanded-input-hobbies-custom-input"
                        value={website}
                        onChange={(e) =>
                          handleWebsiteChange(index, e.target.value)
                        }
                        placeholder="Website URL (e.g., https://myportfolio.com)"
                      />
                      <div
                        className="close-btn-hobby"
                        onClick={() => removeWebsite(index)}
                      >
                        <img src={closeicon} alt="Remove" />
                      </div>
                    </div>
                  ))}

                  <div className="additional-form-expanded-language-add-remove-save-btn">
                    <div
                      onClick={addWebsite}
                      className="additional-form-expanded-hobby-add"
                    >
                      <p>Add Another Website</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              className={`additional-add-your-own-form ${
                expandedSection === "custom" ? "expanded" : ""
              }`}
            >
              <div
                className="additional-form-heder-main"
                onClick={() => toggleExpand("custom")}
              >
                <div className="additional-form-icon">
                  <img src={link} alt="" />
                </div>
                <div className="additional-form-item-content">
                  <div className="additional-form-item-title">
                    <p>Add your own (Custom Section)</p>
                  </div>
                  <div className="additional-form-item-sub-title">
                    <p>
                      Use this space to build a custom section, and make it your
                      own.
                    </p>
                  </div>
                </div>
              </div>

              {expandedSection === "custom" && (
                <div className="additional-form-expanded-content">
                  {customSections.map((section, index) => (
                    <div
                      key={index}
                      className="additional-form-expanded-input-custom-main"
                    >
                      <div className="additional-form-expanded-input-custom-title">
                        <input
                          className="additional-form-expanded-input-hobbies-custom-input"
                          value={section.title}
                          onChange={(e) =>
                            handleCustomSectionTitleChange(
                              index,
                              e.target.value
                            )
                          }
                          placeholder="Add Heading"
                        />
                        <div
                          className="close-btn-hobby"
                          onClick={() => removeCustomSection(index)}
                        >
                          <img src={closeicon} alt="Remove" />
                        </div>
                      </div>
                      <div className="additional-form-expanded-input-custom-text-area-main">
                        <div className="custtoolbar">
                          <button
                            className={
                              customActiveStyles[index]?.bold ? "active" : ""
                            }
                            onClick={() => toggleInlineStyleCust(index, "BOLD")}
                          >
                            <FontAwesomeIcon icon={faBold} />
                          </button>
                          <button
                            className={
                              customActiveStyles[index]?.italic ? "active" : ""
                            }
                            onClick={() =>
                              toggleInlineStyleCust(index, "ITALIC")
                            }
                          >
                            <FontAwesomeIcon icon={faItalic} />
                          </button>
                          <button
                            className={
                              customActiveStyles[index]?.underline
                                ? "active"
                                : ""
                            }
                            onClick={() =>
                              toggleInlineStyleCust(index, "UNDERLINE")
                            }
                          >
                            <FontAwesomeIcon icon={faUnderline} />
                          </button>
                          <button
                            className={
                              customActiveBlockTypes[index] ===
                              "unordered-list-item"
                                ? "active"
                                : ""
                            }
                            onClick={() =>
                              toggleBlockTypeCust(index, "unordered-list-item")
                            }
                          >
                            <FontAwesomeIcon icon={faListUl} />
                          </button>
                          <button
                            className={
                              customActiveBlockTypes[index] ===
                              "ordered-list-item"
                                ? "active"
                                : ""
                            }
                            onClick={() =>
                              toggleBlockTypeCust(index, "ordered-list-item")
                            }
                          >
                            <FontAwesomeIcon icon={faListOl} />
                          </button>
                          <button onClick={() => handleUndo(index)}>
                            <FontAwesomeIcon icon={faUndo} />
                          </button>
                          <button onClick={() => handleRedo(index)}>
                            <FontAwesomeIcon icon={faRedo} />
                          </button>
                        </div>
                        <div className="proeditor-container">
                          <Editor
                            editorState={customSectionsEditorState[index]}
                            onChange={(newState) =>
                              handleCustomeEditorChange(index, newState)
                            }
                            onFocus={() => handleEditorFocus(index)}
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <div className="additional-form-expanded-language-add-remove-save-btn">
                    <div
                      onClick={addCustomSection}
                      className="additional-form-expanded-hobby-add"
                    >
                      Add Another Custom Section
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="additional-form-right">
          <div className="additional-form-right-body">
            <div className="additional-form-right-resume-main">
              {resumeData.selectedTemplate && (
                <img
                  src={
                    templates.find((t) => t.id === resumeData.selectedTemplate)
                      ?.thumbnail || resumeImage
                  }
                  alt="Selected Template"
                />
              )}
            </div>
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
      <div className="additional-form-footer">
        <div className="additional-form-previw">
          <p onClick={() => setIsPreviewOpen(true)}>Preview</p>
        </div>
        <div className="additional-form-full-save">
          <p onClick={handleSaveAndNext}>Save and next</p>
        </div>
        <PreviewModal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          resumeData={resumeData}
        />
      </div>
      {/* Bottom Bar for Mobile */}
      <div className="WorkHistory_bottomBar">
        <button
          className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
          onClick={handleSaveAndNext}
          type="button"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Additionalform;
