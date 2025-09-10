import { useState, useContext, useRef, useEffect } from "react";
import React from "react";
import { ResumeContext } from "../../../context/ResumeContext";
import previewimg from "../../../IMAGES/landing/cv.jpg";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import "./WorkHistory.css";
import "./WorkHistorysectiontwo.css";
import "./WorkHistory_description.css";
import "./WorkHistorySummary.css";
import { FaSearch } from "react-icons/fa";

import PreviewModal from "../../../components/PreviewModal/PreviewModal";
import WriteAiPopup from "./Writeaipopup";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { ListNode, ListItemNode } from "@lexical/list";
import { ParagraphNode, TextNode } from "lexical";
import AIPopup from "./AIPopup";
import {
  Editor,
  EditorState,
  RichUtils,
  convertToRaw,
  convertFromRaw,
  ContentState,
  ContentBlock,
  genKey,
  Modifier,
  SelectionState,
  CharacterMetadata,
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
import "./drafteditor.css";
import { List } from "immutable";
import TemplatePopup from "../ChangeTemplate/Templatepopup";
import {
  baseUrl,
  resumeSession,
  workHistoryAi,
  workAiSuggestions,
} from "../../../utils/constants";
import axiosInstance from "../../../utils/axiosinstance";
import { debounce } from "lodash";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";
import pen from "../../../IMAGES/pen.png";
import bin from "../../../IMAGES/bin.png";
import { FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";
import { stateToHTML } from "draft-js-export-html";
import GoBack from "../../../components/Goback/Goback";


const WorkHistory = ({ setActiveSection, activeSubStep, setActiveSubStep }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [addedSuggestions, setAddedSuggestions] = useState([]);
  const [templates, setTemplates] = useState([]);
  const navigate = useNavigate();
  const [cameFromFinal, setCameFromFinal] = useState(false);
  console.log("workcameFromFinal:", cameFromFinal);

  const { stepses } = useParams();
  const {
    resumeData,
    setResumeData,
    addWorkExperience,
    editWorkExperience,
    deleteWorkExperience,
  } = useContext(ResumeContext);

  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isCurrentlyWorking, setIsCurrentlyWorking] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentJob, setCurrentJob] = useState({
    id: null,
    workposition: "",
    company: "",
    city: "",
    country: "",
    startYear: "",
    endYear: "",
    description: "",
  });
  const [showAIPopup, setShowAIPopup] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [aiAnswers, setAiAnswers] = useState(["", "", "", "", "", ""]);
  const [editorJSON, setEditorJSON] = useState(null);
  const [isWriteAIPopupOpen, setIsWriteAIPopupOpen] = useState(false);
  const [aiGeneratedText, setAiGeneratedText] = useState("");
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const buttonRef = useRef(null);
  const [popupPosition, setPopupPosition] = useState({ top: 0, left: 100 });
  const popupRef = useRef(null);
  const [selectedJobId, setSelectedJobId] = useState(() => {
    return localStorage.getItem("selectedJobId") || null;
  });
  const [isAILoading, setIsAILoading] = useState(false);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);
  const [jobToDelete, setJobToDelete] = useState(null);
  const [showIntro, setShowIntro] = useState(() => {
    const hideIntroTips = localStorage.getItem("hideIntroTips");
    return hideIntroTips === "true" ? false : true;
  });

  const [editorState, setEditorState] = useState(() => {
    if (currentJob?.description) {
      try {
        const contentState = convertFromRaw(JSON.parse(currentJob.description));
        let editorState = EditorState.createWithContent(contentState);
        const contentBlocks = contentState.getBlocksAsArray();
        if (
          contentBlocks.length > 0 &&
          contentBlocks[0].getType() !== "unordered-list-item"
        ) {
          editorState = RichUtils.toggleBlockType(
            editorState,
            "unordered-list-item"
          );
        }
        return editorState;
      } catch (error) {
        let editorState = EditorState.createEmpty();
        editorState = RichUtils.toggleBlockType(
          editorState,
          "unordered-list-item"
        );
        return editorState;
      }
    }
    let editorState = EditorState.createEmpty();
    editorState = RichUtils.toggleBlockType(editorState, "unordered-list-item");
    return editorState;
  });

  useEffect(() => {
    if (selectedJobId) {
      localStorage.setItem("selectedJobId", selectedJobId);
    }
  }, [selectedJobId]);

  useEffect(() => {
    return () => {
      localStorage.removeItem("selectedJobId");
    };
  }, []);

  useEffect(() => {
    if (stepses && stepses !== activeSubStep) {
      setActiveSubStep(stepses);
    }
    fetchTemplates(setTemplates, setError, setLoading);
    const hideIntroTips = localStorage.getItem("hideIntroTips");
    if (hideIntroTips === "true" && stepses === "intro") {
      setActiveSubStep("form");
      navigate("/resume-form/work-history/form");
    }
  }, [stepses, activeSubStep, setActiveSubStep, navigate]);

  const handleDontShowTips = () => {
    localStorage.setItem("hideIntroTips", "true");
    setShowIntro(false);
    setActiveSubStep("form");
    navigate("/resume-form/work-history/form");
  };

  const editorConfig = {
    namespace: "WorkHistoryEditor",
    theme: {
      paragraph: "editor-paragraph",
      text: {
        underline: "editor-underline",
      },
    },
    onError(error) {
      console.error("Lexical Error:", error);
    },
    nodes: [
      ParagraphNode,
      TextNode,
      ListNode,
      ListItemNode,
      HeadingNode,
      QuoteNode,
    ],
  };

  const [isTemplatePopupOpen, setIsTemplatePopupOpen] = useState(false);

  const handleChangeTemplateClick = () => {
    setIsTemplatePopupOpen(true);
  };
  const handleClosePopupTemplate = () => {
    setIsTemplatePopupOpen(false);
  };

  const fetchSuggestions = debounce(async (keyword) => {
    if (!keyword.trim()) {
      setSuggestions([]);
      return;
    }

    try {
      setIsLoading(true);
      setError("");

      const response = await axiosInstance.post(baseUrl + workAiSuggestions, {
        keyword,
      });

      const cleanedSuggestions = (response.data.suggestions || []).map(
        (skill) =>
          skill
            .replace(/^"|"$/g, "")
            .replace(/^[^\w\s]+/, "")
            .replace(/[^\w\s]+$/, "")
            .trim()
      );

      setSuggestions(cleanedSuggestions);
    } catch (error) {
      setError(error.response?.data?.error || "Failed to fetch suggestions");
      setSuggestions([]);
      toast.error(error.response?.data?.error || "Failed to fetch suggestions");
    } finally {
      setIsLoading(false);
    }
  }, 500);

  useEffect(() => {
    console.log("currentJob in production:", resumeData.workExperience);
  }, [resumeData.workExperience]);

  const getActiveStyles = () => {
    const selection = editorState.getSelection();
    const contentState = editorState.getCurrentContent();
    const inlineStyles = editorState.getCurrentInlineStyle();
    const block = contentState.getBlockForKey(selection.getStartKey());
    const blockType = block ? block.getType() : "unstyled";

    return {
      BOLD: inlineStyles.has("BOLD"),
      ITALIC: inlineStyles.has("ITALIC"),
      UNDERLINE: inlineStyles.has("UNDERLINE"),
      "unordered-list-item": blockType === "unordered-list-item",
      "ordered-list-item": blockType === "ordered-list-item",
    };
  };

  const activeStyles = getActiveStyles();

  useEffect(() => {
    if (
      activeSubStep === "description" &&
      resumeData.workExperience.length > 0
    ) {
      const storedJobId = localStorage.getItem("selectedJobId");
      const jobIdToUse = selectedJobId || storedJobId;

      if (jobIdToUse) {
        const job = resumeData.workExperience.find(
          (job) => job.id === Number(jobIdToUse)
        );
        if (job) {
          setCurrentJob(job);
          setSelectedJobId(Number(jobIdToUse));
          try {
            const rawContent = JSON.parse(job.description || "{}");
            if (rawContent.blocks) {
              let editorState = EditorState.createWithContent(
                convertFromRaw(rawContent)
              );
              editorState = RichUtils.toggleBlockType(
                editorState,
                "unordered-list-item"
              );
              setEditorState(editorState);
            } else {
              let editorState = EditorState.createEmpty();
              editorState = RichUtils.toggleBlockType(
                editorState,
                "unordered-list-item"
              );
              setEditorState(editorState);
            }
          } catch (error) {
            console.error("Error parsing description JSON:", error);
            let editorState = EditorState.createEmpty();
            editorState = RichUtils.toggleBlockType(
              editorState,
              "unordered-list-item"
            );
            setEditorState(editorState);
          }
        } else {
          const latestJob =
            resumeData.workExperience[resumeData.workExperience.length - 1];
          setCurrentJob(latestJob);
          setSelectedJobId(latestJob.id);
          localStorage.setItem("selectedJobId", latestJob.id);
          try {
            const rawContent = JSON.parse(latestJob.description || "{}");
            if (rawContent.blocks) {
              let editorState = EditorState.createWithContent(
                convertFromRaw(rawContent)
              );
              editorState = RichUtils.toggleBlockType(
                editorState,
                "unordered-list-item"
              );
              setEditorState(editorState);
            } else {
              let editorState = EditorState.createEmpty();
              editorState = RichUtils.toggleBlockType(
                editorState,
                "unordered-list-item"
              );
              setEditorState(editorState);
            }
          } catch (error) {
            console.error("Error parsing description JSON:", error);
            let editorState = EditorState.createEmpty();
            editorState = RichUtils.toggleBlockType(
              editorState,
              "unordered-list-item"
            );
            setEditorState(editorState);
          }
        }
      } else {
        const latestJob =
          resumeData.workExperience[resumeData.workExperience.length - 1];
        if (latestJob) {
          setCurrentJob(latestJob);
          setSelectedJobId(latestJob.id);
          localStorage.setItem("selectedJobId", latestJob.id);
          try {
            const rawContent = JSON.parse(latestJob.description || "{}");
            if (rawContent.blocks) {
              let editorState = EditorState.createWithContent(
                convertFromRaw(rawContent)
              );
              editorState = RichUtils.toggleBlockType(
                editorState,
                "unordered-list-item"
              );
              setEditorState(editorState);
            } else {
              let editorState = EditorState.createEmpty();
              editorState = RichUtils.toggleBlockType(
                editorState,
                "unordered-list-item"
              );
              setEditorState(editorState);
            }
          } catch (error) {
            console.error("Error parsing description JSON:", error);
            let editorState = EditorState.createEmpty();
            editorState = RichUtils.toggleBlockType(
              editorState,
              "unordered-list-item"
            );
            setEditorState(editorState);
          }
        }
      }
    }
    console.log("Resume Data on mount/refreshed:", resumeData.workExperience);
    console.log("Current Job on mount/refreshed:", currentJob);
  }, [resumeData.workExperience, selectedJobId, activeSubStep]);

  const saveWorkExperienceToAPI = async (workExperienceData) => {
    console.log("Saving work experience to API...", workExperienceData);

    const resumeId = localStorage.getItem("resumeId");
    if (!resumeId) {
      toast.error("Resume ID not found. Please create a resume first.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("resumeId", resumeId);
      formData.append("section_type", "experience");
      formData.append("title", "Work Experience");
      formData.append("content", JSON.stringify(workExperienceData));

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
        console.log("Section updated work experience:", response.data);
      }
    } catch (error) {
      console.error("Failed to save work experience:", error);
      toast.error("Failed to save work experience. Please try again.");
    }
  };

  const handleKeyCommand = (command) => {
    const newState = RichUtils.handleKeyCommand(editorState, command);
    if (newState) {
      setEditorState(newState);
      return "handled";
    }
    return "not-handled";
  };

  const toggleInlineStyle = (style) => {
    setEditorState((prevEditorState) =>
      RichUtils.toggleInlineStyle(prevEditorState, style)
    );
  };

  const toggleBlockType = (blockType) => {
    setEditorState(RichUtils.toggleBlockType(editorState, blockType));
  };

  const handleUndo = () => {
    const newEditorState = EditorState.undo(editorState);
    setEditorState(
      EditorState.forceSelection(newEditorState, newEditorState.getSelection())
    );
  };

  const handleRedo = () => {
    const newEditorState = EditorState.redo(editorState);
    setEditorState(
      EditorState.forceSelection(newEditorState, newEditorState.getSelection())
    );
  };

  const togglePopup = () => {
    setIsPopupOpen((prev) => !prev);

    setTimeout(() => {
      if (buttonRef.current && popupRef.current) {
        const buttonRect = buttonRef.current.getBoundingClientRect();
        const popupHeight = popupRef.current.offsetHeight || 80;
        const popupWidth = popupRef.current.offsetWidth || 180;
        const viewportHeight = window.innerHeight;
        const viewportWidth = window.innerWidth;

        let topPosition = buttonRect.top - popupHeight - 10;
        let leftPosition =
          buttonRect.left + buttonRect.width / 2 - popupWidth / 2;

        if (buttonRect.top - popupHeight < 0) {
          topPosition = buttonRect.bottom + 10;
        }
        if (leftPosition < 10) leftPosition = 10;
        if (leftPosition + popupWidth > viewportWidth) {
          leftPosition = viewportWidth - popupWidth - 10;
        }

        setPopupPosition({
          top: topPosition + window.scrollY,
          left: leftPosition + window.scrollX,
        });
      }
    }, 0);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isPopupOpen &&
        popupRef.current &&
        !popupRef.current.contains(event.target) &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsPopupOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isPopupOpen]);

  useEffect(() => {
    if (!activeSubStep) setActiveSubStep("intro");
  }, [activeSubStep]);

  const handleAIPopupComplete = async (responses) => {
    console.log("Collected AI Responses:", responses);
    setIsAILoading(true);
    try {
      const airesponses = await axiosInstance.post(baseUrl + workHistoryAi, {
        ai_answers: responses,
      });
      if (airesponses.status === 200) {
        console.log("AI Responses:", airesponses.data);
        const aiDescriptions =
          airesponses.data.description?.aiDescription || [];
        const formattedText = aiDescriptions
          .filter((res) => res.trim() !== "")
          .map((res) => `• ${res}`)
          .join("\n");
        console.log("Formatted AI Text:", formattedText);
        setAiGeneratedText(formattedText);
        const contentState = ContentState.createFromText(formattedText);
        const newEditorState = EditorState.createWithContent(contentState);
        setEditorState(newEditorState);
      }
    } catch (error) {
      console.error("Error generating AI description:", error);
    } finally {
      setIsAILoading(false);
      setShowAIPopup(false);
    }
  };

  const insertTextAtCursor = (text) => {
    const contentState = editorState.getCurrentContent();
    const blockMap = contentState.getBlockMap();
    const lastBlock = blockMap.last();
    const lastBlockKey = lastBlock.getKey();
    const currentBlockType = lastBlock.getType();
    const isListBlock = ["unordered-list-item", "ordered-list-item"].includes(
      currentBlockType
    );
    let newContentState = contentState;
    let newSelection;
    const targetBlockType =
      currentBlockType === "ordered-list-item"
        ? "ordered-list-item"
        : "unordered-list-item";

    if (!isListBlock || contentState.getBlockMap().size === 0) {
      newSelection = new SelectionState({
        anchorKey: lastBlockKey,
        anchorOffset: lastBlock.getLength(),
        focusKey: lastBlockKey,
        focusOffset: lastBlock.getLength(),
      });

      newContentState = Modifier.setBlockType(
        newContentState,
        newSelection,
        targetBlockType
      );
      newContentState = Modifier.insertText(
        newContentState,
        newSelection,
        text
      );
      newSelection = new SelectionState({
        anchorKey: lastBlockKey,
        anchorOffset: lastBlock.getLength() + text.length,
        focusKey: lastBlockKey,
        focusOffset: lastBlock.getLength() + text.length,
      });
    } else {
      newContentState = Modifier.splitBlock(
        newContentState,
        new SelectionState({
          anchorKey: lastBlockKey,
          anchorOffset: lastBlock.getLength(),
          focusKey: lastBlockKey,
          focusOffset: lastBlock.getLength(),
        })
      );

      const newBlockKey = newContentState.getSelectionAfter().getStartKey();

      newContentState = Modifier.insertText(
        newContentState,
        newContentState.getSelectionAfter(),
        text
      );

      newContentState = Modifier.setBlockType(
        newContentState,
        newContentState.getSelectionAfter(),
        targetBlockType
      );

      newSelection = new SelectionState({
        anchorKey: newBlockKey,
        anchorOffset: text.length,
        focusKey: newBlockKey,
        focusOffset: text.length,
      });
    }

    newContentState = newContentState.merge({
      selectionBefore: newContentState.getSelectionAfter(),
      selectionAfter: newSelection,
    });

    const newEditorState = EditorState.push(
      editorState,
      newContentState,
      "insert-characters"
    );

    setEditorState(EditorState.forceSelection(newEditorState, newSelection));
    setAddedSuggestions((prev) => [...prev, text]);
  };

  useEffect(() => {
    const contentState = editorState.getCurrentContent();
    const plainText = contentState.getPlainText();

    setAddedSuggestions((prev) =>
      prev.filter((suggestion) => plainText.includes(suggestion))
    );
  }, [editorState]);

  const editorRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Update local job object first
    const updatedJob = {
      ...currentJob,
      [name]: value,
    };

    // Validate start and end dates
    if (
      updatedJob.startYear &&
      updatedJob.endYear &&
      updatedJob.endYear !== "Present" &&
      new Date(updatedJob.startYear) > new Date(updatedJob.endYear)
    ) {
      alert("End date cannot be earlier than the start date.");
      return;
    }

    // Update current job
    setCurrentJob(updatedJob);

    // Update resume data
    setResumeData((prevData) => ({
      ...prevData,
      workExperience: prevData.workExperience.map((job) =>
        job.id === currentJob.id ? updatedJob : job
      ),
    }));
  };

  const handleCheckboxChange = () => {
    setIsCurrentlyWorking(!isCurrentlyWorking);
    setCurrentJob((prev) => ({
      ...prev,
      endYear: !isCurrentlyWorking ? "Present" : "",
    }));
  };

  const handleSaveJob = () => {
    if (
      !currentJob.workposition ||
      !currentJob.company ||
      !currentJob.startYear
    ) {
      alert("Please fill all required fields.");
      return false;
    }

    const updatedJob = editMode
      ? currentJob
      : { ...currentJob, id: Date.now() };

    const updatedWorkExperience = Array.isArray(resumeData.workExperience)
      ? editMode
        ? resumeData.workExperience.map((job) =>
            job.id === currentJob.id ? updatedJob : job
          )
        : [...resumeData.workExperience, updatedJob]
      : [updatedJob];

    setResumeData((prevData) => ({
      ...prevData,
      workExperience: updatedWorkExperience,
    }));

    saveWorkExperienceToAPI(updatedWorkExperience);

    setCurrentJob(updatedJob);
    setSelectedJobId(updatedJob.id);
    localStorage.setItem("selectedJobId", updatedJob.id);
    setEditorState(EditorState.createEmpty());

    setShowAIPopup(true);
    setAiStep(0);
    setActiveSubStep("description");

    return true;
  };

  const handleConfirmDelete = (jobId) => {
    try {
      deleteWorkExperience(jobId);
      if (selectedJobId === jobId) {
        setSelectedJobId(null);
        localStorage.removeItem("selectedJobId");
      }
      toast.success("Work experience deleted successfully!", {
        position: "top-right",
      });
    } catch (error) {
      toast.error("Failed to delete work experience. Please try again.");
      console.error("Deletion error:", error);
    } finally {
      setShowDeleteConfirmation(false);
    }
  };

  const handleDelete = (jobId) => {
    setJobToDelete(jobId);
    setShowDeleteConfirmation(true);
  };

  useEffect(() => {
    if (localStorage.getItem("cameFromFinal") === "true") {
      setCameFromFinal(true);
    }
  }, []);

  const handleEdit = (job) => {
    setCurrentJob(job);
    setEditorJSON(job.description);
    setEditMode(true);
    setSelectedJobId(job.id);
    localStorage.setItem("selectedJobId", job.id);
    setActiveSubStep("form");

    // If navigating from the final page, set cameFromFinal in localStorage
    if (localStorage.getItem("cameFromFinal") === "true") {
      localStorage.setItem("cameFromFinal", "true"); // Ensure it's still set
    }

    navigate("/resume-form/work-history/form");
  };

  const [showNoExperiencePopup, setShowNoExperiencePopup] = useState(false);

  const handleNoExperienceConfirm = () => {
    setShowNoExperiencePopup(false);
    setActiveSection("education");
    navigate("/resume-form/education");
  };

  const handleNextStep = () => {
    console.log("Moving to next step:", activeSubStep);
    if (activeSubStep === "form") {
      const hasRequiredFields =
        currentJob.workposition && currentJob.company && currentJob.startYear;

      if (resumeData.workExperience.length === 0 && !hasRequiredFields) {
        setShowNoExperiencePopup(true);
        return;
      }
       if (resumeData.workExperience.length > 0 && !hasRequiredFields) {
    setActiveSubStep("summary");
    navigate("/resume-form/work-history/summary");
    return;
  }
    }

    if (activeSubStep === "form") {
      const isJobSaved = handleSaveJob();
      if (!isJobSaved) return;
    }

    if (activeSubStep === "description") {
      const updatedWorkExperience = resumeData.workExperience.map((job) =>
        job.id === currentJob.id ? currentJob : job
      );
      saveWorkExperienceToAPI(updatedWorkExperience);
      handleSaveDescription();
    }

    const nextStep = {
      intro: "form",
      form: "description",
      description: "summary",
      summary: "education",
    }[activeSubStep];

    if (nextStep === "education") {
      setActiveSection("education");
      localStorage.removeItem("selectedJobId");

      if (localStorage.getItem("cameFromFinal") === "true") {
        localStorage.removeItem("cameFromFinal");
        navigate("/resume-final-part");
      } else {
        navigate("/resume-form/education");
      }
    } else {
      setActiveSubStep(nextStep);
      navigate(`/resume-form/work-history/${nextStep}`);
    }
  };

  const handlePrevStep = () => {
    const hasIntroBeenShown = localStorage.getItem("hideIntroTips");
    if (activeSubStep === "form") {
      // If came from final, go back to description step instead of cv-heading
      if (localStorage.getItem("cameFromFinal") === "true") {
        setActiveSubStep("description");
        navigate("/resume-form/work-history/description");
      } else if (hasIntroBeenShown === "true") {
        setActiveSection("cv-heading");
        navigate("/resume-form/cv-heading");
      } else {
        setActiveSubStep("intro");
        navigate("/resume-form/work-history/intro");
      }
    } else {
      const prevStep = {
        description: "form",
        summary: "description",
      }[activeSubStep];

      if (prevStep) {
        setActiveSubStep(prevStep);

        if (localStorage.getItem("cameFromFinal") === "true") {
          localStorage.removeItem("cameFromFinal"); // Clear the flag
          navigate("/resume-final-part");
        } else {
          navigate(`/resume-form/work-history/${prevStep}`);
        }
      } else {
        setActiveSection("cv-heading");
        navigate("/resume-form/cv-heading");
      }
    }
  };

  const handleSaveDescription = () => {
    const contentState = editorState.getCurrentContent();
    const rawContent = JSON.stringify(convertToRaw(contentState));

    const updatedJob = { ...currentJob, description: rawContent };
    const updatedWorkExperience = resumeData.workExperience.map((job) =>
      job.id === currentJob.id ? updatedJob : job
    );

    setCurrentJob(updatedJob);
    setResumeData((prev) => ({
      ...prev,
      workExperience: updatedWorkExperience,
    }));
    saveWorkExperienceToAPI(updatedWorkExperience);

    alert("Description saved successfully! ✅");
  };

  useEffect(() => {
    if (selectedJobId && resumeData.workExperience.length > 0) {
      const job = resumeData.workExperience.find(
        (job) => job.id === selectedJobId
      );
      if (job) {
        setCurrentJob(job);

        try {
          const rawContent = JSON.parse(job.description || "{}");
          if (rawContent.blocks) {
            setEditorState(
              EditorState.createWithContent(convertFromRaw(rawContent))
            );
          } else {
            setEditorState(EditorState.createEmpty());
          }
        } catch (error) {
          console.error("Error parsing description JSON:", error);
          setEditorState(EditorState.createEmpty());
        }
      }
    }
  }, [resumeData.workExperience, selectedJobId]);

  const convertDraftToHTML = (description) => {
    try {
      if (!description || description === "null") return "";
      const contentState = convertFromRaw(JSON.parse(description));
      return stateToHTML(contentState);
    } catch (error) {
      console.error("Error converting Draft.js JSON:", error);
      return description;
    }
  };

  const handleSearch = () => {
    fetchSuggestions(searchTerm);
  };

  const getDescriptionSentences = () => {
    const contentState = editorState.getCurrentContent();
    const blocks = contentState.getBlocksAsArray();
    const sentences = [];
    blocks.forEach((block) => {
      const text = block.getText();
      const blockSentences = text.split(/\.|\!|\?/).filter((s) => s.trim());
      sentences.push(...blockSentences.map((s) => s.trim() + "."));
    });
    return sentences;
  };

  const updateEditorWithDescription = (sentences) => {
    const sentenceArray = Array.isArray(sentences)
      ? sentences.filter((s) => s.trim())
      : [sentences].filter((s) => s.trim());

    console.log("Received sentences:", sentenceArray);

    if (!sentenceArray.length) {
      let emptyEditorState = EditorState.createEmpty();
      emptyEditorState = RichUtils.toggleBlockType(
        emptyEditorState,
        "unordered-list-item"
      );
      setEditorState(emptyEditorState);
      return;
    }

    const currentInlineStyles = editorState.getCurrentInlineStyle();

    const targetBlockType = "unordered-list-item";

    const blocks = sentenceArray.map((sentence) => {
      return new ContentBlock({
        key: genKey(),
        type: targetBlockType,
        text: sentence.trim(),
        characterList: List(
          sentence.split("").map(() => CharacterMetadata.create())
        ),
      });
    });

    let newContentState = ContentState.createFromBlockArray(blocks);

    newContentState = currentInlineStyles.reduce((contentState, style) => {
      return Modifier.applyInlineStyle(
        contentState,
        contentState.getSelectionAfter(),
        style
      );
    }, newContentState);

    let newEditorState = EditorState.createWithContent(newContentState);

    newEditorState = RichUtils.toggleBlockType(newEditorState, targetBlockType);

    setEditorState(newEditorState);

    const rawContent = JSON.stringify(convertToRaw(newContentState));
    setCurrentJob((prev) => ({
      ...prev,
      description: rawContent,
    }));

    editWorkExperience({
      ...currentJob,
      description: rawContent,
    });
  };

  const handleAddAnotherPosition = () => {
    const newJob = {
      id: null,
      workposition: "",
      company: "",
      city: "",
      country: "",
      startYear: "",
      endYear: "",
      description: "",
    };

    setCurrentJob(newJob);
    setSelectedJobId(null);
    localStorage.removeItem("selectedJobId");
    setEditMode(false);
    setActiveSubStep("form");
    navigate("/resume-form/work-history/form");
  };

  return (
    <div className="WorkHistory_container">
      {activeSubStep === "intro" && showIntro && (
        <div className="WorkHistoryIntro">
          <div className="WorkHistoryIntro_left">
            <div className="WorkHistoryIntro_text">
              <div className="WorkHistoryIntro_content">
                <GoBack
  sectionNumber="2"
  sectionName="Work History"
  onGoBack={() => {
    setActiveSection("cv-heading");
    navigate("/resume-form/cv-heading");
  }}
/>


                <h2 className="WorkHistoryIntro_Heading">
                  Work history Let's help you fill this section
                </h2>

                <p className="WorkHistoryIntro_SubHeading">
                  You need to know that employers scan your CV for six seconds
                  to decide if you're a match; we'll suggest bullet points that
                  make a great impression.
                </p>
                <p
                  className="WorkHistoryIntro_secondSubheading"
                  onClick={handleDontShowTips}
                  style={{ cursor: "pointer" }}
                >
                  {"Don't show me tips anymore >"}
                </p>
              </div>
            </div>

            <div className="WorkHistoryIntro_preview">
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

          {/* Buttons for Desktop */}
          <div className="WorkHistoryIntro_buttons">
            {/* <button
              className="WorkHistoryIntro_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button> */}
            <button
              className="WorkHistoryIntro_next-btn"
              onClick={handleNextStep}
              type="button"
            >
              Next: Work history
            </button>
          </div>

          {/* Bottom Bar for Mobile */}
          <div className="WorkHistoryIntro_bottomBar">
            <button
              className="WorkHistoryIntro_bottomBarBtn WorkHistoryIntro_nextBtnMobile"
              onClick={handleNextStep}
              type="button"
            >
              Next: Work history
            </button>
          </div>
        </div>
      )}

      {activeSubStep === "form" && (
        <div className="WorkHistory_main">
          <div className="WorkHistory_heading">
           <GoBack
  sectionNumber="2"
  sectionName="Work History"
  onGoBack={handlePrevStep}
/>

            <h2 className="WorkHistory_mainHead">
              Tell us about your work history
            </h2>
            <p className="WorkHistory_Subhead">
              Start with your most recent job and work backwards.
            </p>
          </div>

          <div className="WorkHistory_form">
  <div className="WorkHistory_inputGroup jobTitleInput">
    <label htmlFor="jobTitle">Job Title</label>
    <input
      type="text"
      id="workposition"
      name="workposition"
      placeholder="Enter your job title"
      value={currentJob.workposition}
      onChange={handleChange}
    />
  </div>

  <div className="WorkHistory_inputGroup employerInput">
    <label htmlFor="company">Employer</label>
    <input
      type="text"
      id="company"
      name="company"
      placeholder="Enter employer name"
      value={currentJob.company}
      onChange={handleChange}
    />
  </div>

  {/* Rest of the input groups remain unchanged */}
  <div className="WorkHistory_inputGroup">
    <label htmlFor="city">City</label>
    <input
      type="text"
      id="city"
      name="city"
      placeholder="Enter city"
      value={currentJob.city}
      onChange={handleChange}
    />
  </div>

  <div className="WorkHistory_inputGroup">
    <label htmlFor="country">Country</label>
    <input
      type="text"
      id="country"
      name="country"
      placeholder="Enter country"
      value={currentJob.country}
      onChange={handleChange}
    />
  </div>

  <div className="WorkHistory_inputGroup">
    <label htmlFor="startDate">Start Date</label>
    <input
      type="date"
      id="startYear"
      name="startYear"
      placeholder="Enter start year"
      value={currentJob.startYear}
      onChange={handleChange}
    />
  </div>

  <div className="WorkHistory_inputGroup">
    <label htmlFor="endDate">End Date</label>
    {isCurrentlyWorking ? (
      <input
        type="text"
        id="endYear"
        name="endYear"
        placeholder="Enter end year"
        value="Present"
        disabled
      />
    ) : (
      <input
        type="date"
        id="endYear"
        name="endYear"
        placeholder="Enter end year"
        value={currentJob.endYear}
        onChange={handleChange}
      />
    )}
  </div>

  <div className="WorkHistory_checkbox">
    <input
      type="checkbox"
      id="currentlyWorking"
      checked={isCurrentlyWorking}
      onChange={handleCheckboxChange}
    />
    <label htmlFor="currentlyWorking">I Currently Work Here</label>
  </div>
</div>

          {/* Buttons for Desktop */}
          <div className="WorkHistory_buttons">
            {/* <button
              className="WorkHistory_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button> */}
            <button
              type="button"
              className="WorkHistory_next-btn"
              onClick={handleNextStep}
            >
              Next: Describe Your Experience
            </button>

            {showNoExperiencePopup && (
              <div className="Valid_no-experience-popup">
                <div className="Valid_popup-content">
                  <button
                    className="Valid_popup-close"
                    onClick={() => setShowNoExperiencePopup(false)}
                  >
                    ✕
                  </button>
                  <h3>MORE INFORMATION NEEDED</h3>
                  <p>
                    It looks like you haven't entered any work history details.
                    <br />
                    We recommend you add at least one position if possible, be
                    it paid or not.
                  </p>
                  <button
                    className="Valid_popup-add-btn"
                    onClick={() => setShowNoExperiencePopup(false)}
                  >
                    Add
                  </button>
                  <p
                    className="Valid_no-experience-link"
                    onClick={handleNoExperienceConfirm}
                  >
                    I don't have any work experience
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Bar for Mobile */}
          <div className="WorkHistory_bottomBar">
            <button
              className="WorkHistory_bottomBarBtn WorkHistory_nextBtnMobile"
              onClick={handleNextStep}
              type="button"
            >
              Next: Describe Your Experience
            </button>
          </div>
        </div>
      )}
      {showAIPopup && (
        <AIPopup
          isOpen={showAIPopup}
          onClose={() => setShowAIPopup(false)}
          onComplete={handleAIPopupComplete}
        />
      )}

      {activeSubStep === "description" && (
        <div className="WorkDescription_container">
          <div className="WorkDescription_header">
            <GoBack
  sectionNumber="2"
  sectionName="Work History"
  onGoBack={handlePrevStep}
/>
            <h2 className="WorkDescription_heading">
              Describe your experience
            </h2>
          </div>

          <div className="WorkDescription_content">
            <div className="WorkDescription_leftSection">
              {currentJob && currentJob.workposition && currentJob.company && (
                <div className="WorkDescription_jobDetailsContainer">
                  <p className="WorkDescription_jobTitle">
                    {currentJob.workposition} | {currentJob.company}
                  </p>

                  {currentJob.city &&
                    currentJob.country &&
                    currentJob.startYear && (
                      <p className="WorkDescription_location">
                        {currentJob.city}, {currentJob.country},{" "}
                        {new Date(currentJob.startYear).toLocaleDateString(
                          "en-GB",
                          {
                            day: "2-digit",
                            month: "2-digit",
                            year: "2-digit",
                          }
                        )}{" "}
                        -{" "}
                        {isCurrentlyWorking || currentJob.endYear === "Present"
                          ? "Present"
                          : currentJob.endYear
                          ? new Date(currentJob.endYear).toLocaleDateString(
                              "en-GB",
                              {
                                day: "2-digit",
                                month: "2-digit",
                                year: "2-digit",
                              }
                            )
                          : "Present"}
                      </p>
                    )}
                </div>
              )}

              <div className="workDescription_mainleft">
                <div className="WorkDescription_toolbar_contaone">
                  <div className="toolbar">
                    <button
                      onClick={() => toggleInlineStyle("BOLD")}
                      className={activeStyles.BOLD ? "active" : ""}
                    >
                      <FontAwesomeIcon icon={faBold} />
                    </button>
                    <button
                      onClick={() => toggleInlineStyle("ITALIC")}
                      className={activeStyles.ITALIC ? "active" : ""}
                    >
                      <FontAwesomeIcon icon={faItalic} />
                    </button>
                    <button
                      onClick={() => toggleInlineStyle("UNDERLINE")}
                      className={activeStyles.UNDERLINE ? "active" : ""}
                    >
                      <FontAwesomeIcon icon={faUnderline} />
                    </button>
                    <button
                      onClick={() => toggleBlockType("unordered-list-item")}
                      className={
                        activeStyles["unordered-list-item"] ? "active" : ""
                      }
                    >
                      <FontAwesomeIcon icon={faListUl} />
                    </button>
                    <button
                      onClick={() => toggleBlockType("ordered-list-item")}
                      className={
                        activeStyles["ordered-list-item"] ? "active" : ""
                      }
                    >
                      <FontAwesomeIcon icon={faListOl} />
                    </button>
                    <button onClick={handleUndo}>
                      <FontAwesomeIcon icon={faUndo} />
                    </button>
                    <button onClick={handleRedo}>
                      <FontAwesomeIcon icon={faRedo} />
                    </button>
                  </div>

                  <div className="maineditor">
                    {isAILoading ? (
                      <div className="editor-loading">
                        <p>Loading AI-generated description...</p>
                        <div className="spinner"></div>
                      </div>
                    ) : (
                      <Editor
                        editorState={editorState}
                        handleKeyCommand={handleKeyCommand}
                        onChange={(newState) => {
                          setEditorState(newState);
                        }}
                        autoFocus
                        placeholder="eg:
• Led a marketing team that increased social media engagement by 50% in one quarter through targeted campaigns
• Implemented a new SEO strategy, increasing organic website traffic by 30% over a six-month period.
• Reduced marketing expenses by 20% by adopting a streamlined automation tool for email marketing campaigns.
"
                      />
                    )}
                  </div>
                </div>

                <div className="WorkDescription_aiButtonContainer">
                  <button
                    ref={buttonRef}
                    className="WorkDescription_aiButton"
                    onClick={togglePopup}
                  >
                    Write with AI
                  </button>
                </div>
              </div>
            </div>

            {isPopupOpen && (
              <div
                ref={popupRef}
                className="ai-popup"
                style={{
                  position: "absolute",
                  top: `${popupPosition.top}px`,
                  left: `${popupPosition.left}px`,
                }}
              >
                <div
                  className="ai-popup-item"
                  onClick={() => {
                    setShowAIPopup(true);
                    setIsPopupOpen(false);
                  }}
                >
                  Generate Content
                </div>

                <div
                  className="ai-popup-item"
                  onClick={() => {
                    setIsWriteAIPopupOpen(true);
                    setIsPopupOpen(false);
                  }}
                >
                  Rewrite Section
                </div>
              </div>
            )}
            {isWriteAIPopupOpen && (
              <WriteAiPopup
                trigger={isWriteAIPopupOpen}
                onClose={() => setIsWriteAIPopupOpen(false)}
                descriptionSentences={getDescriptionSentences()}
                onSave={(updatedSentences) => {
                  console.log(
                    "Received updatedSentences:",
                    updatedSentences,
                    typeof updatedSentences
                  );
                  updateEditorWithDescription(updatedSentences);
                  setIsWriteAIPopupOpen(false);
                }}
              />
            )}

            <div className="WorkDescription_suggestions">
              <h3 className="WorkDescription_suggestionsHeading">
                Add phrases just by clicking
              </h3>
              <div className="WorkDescription_searchContainer">
                <input
                  type="text"
                  className="WorkDescription_searchInput"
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

              <div className="WorkDescription_suggestionList">
                {(suggestions || []).map((text, index) => (
                  <div className="WorkDescription_suggestionItem" key={index}>
                    <button
                      className="WorkDescription_addButton"
                      onClick={() => insertTextAtCursor(text)}
                      disabled={addedSuggestions.includes(text)}
                    >
                      Add
                    </button>
                    <p className="WorkDescription_suggestionText">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Buttons for Desktop */}
          <div className="WorkDescription_buttonscontainer">
            {/* <button
              className="WorkHistory_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button> */}
            <button
              className="WorkDescription_nextButton"
              onClick={handleNextStep}
              type="button"
            >
              Next
            </button>
          </div>

          {/* Bottom Bar for Mobile */}
          <div className="WorkHistoryIntro_bottomBar">
            <button
              className="WorkHistoryIntro_bottomBarBtn WorkHistoryIntro_nextBtnMobile"
              onClick={handleNextStep}
              type="button"
            >
              Next
            </button>
          </div>
        </div>
      )}
      {activeSubStep === "summary" && (
        <div className="WorkHistorySummary_container">
          <div className="WorkHistorySummary_header">
            <GoBack
  sectionNumber="2"
  sectionName="Work History"
  onGoBack={handlePrevStep}
/>
            <h2 className="WorkHistorySummary_title">Work Summary</h2>
          </div>

          <div className="WorkHistorySummary_main">
            <div className="WorkHistorySummary_left">
              {resumeData?.workExperience &&
              resumeData.workExperience.length > 0 ? (
                (resumeData?.workExperience || []).map((job, index) => (
                  <div key={job.id} className="WorkHistorySummary_item">
                    <div className="WorkHistorySummary_index">{index + 1}</div>
                    <div className="WorkHistorySummary_actions">
                      <span
                        className="WorkHistorySummary_edit"
                        onClick={() => handleEdit(job)}
                      >
                        <img src={pen} alt="Edit" className="icon-img" />
                      </span>

                      <span
                        className="WorkHistorySummary_delete"
                        onClick={(event) => {
                          event.stopPropagation();
                          handleDelete(job.id);
                        }}
                      >
                        <img src={bin} alt="Delete" className="icon-img" />
                      </span>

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
                                Are you sure you want to delete this entry? You
                                cannot undo this action!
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
                                onClick={() => handleConfirmDelete(jobToDelete)}
                              >
                                Yes, delete entry
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="WorkHistorySummary_content">
                      <h3 className="WorkHistorySummary_jobTitle">
                        {job.workposition}, {job.company}
                      </h3>
                      <p className="WorkHistorySummary_location">
                        {job.city}, {job.country} |{" "}
                        {new Date(job.startYear).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "2-digit",
                        })}{" "}
                        -{" "}
                        {job.isCurrentlyWorking || job.endYear === "Present"
                          ? "Present"
                          : job.endYear &&
                            !isNaN(new Date(job.endYear).getTime())
                          ? new Date(job.endYear).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "2-digit",
                            })
                          : "Present"}
                      </p>
                      <div
                        className="WorkHistorySummary_description"
                        dangerouslySetInnerHTML={{
                          __html: convertDraftToHTML(job.description || ""),
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="noexperience">No work experience added yet.</p>
              )}
              <div className="WorkHistorySummary_addPosition">
                <button
                  className="WorkHistorySummary_addPositionBtn"
                  onClick={handleAddAnotherPosition}
                >
                  ➕ Add Another Position
                </button>
              </div>
            </div>

            <div className="WorkHistorySummary_right">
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

          {/* Buttons for Desktop */}
          <div className="WorkHistorySummary_buttons">
            <button
              className="WorkHistory_preview-btn"
              onClick={() => setIsPreviewOpen(true)}
            >
              Preview
            </button>
            <button className="WorkHistory_next-btn" onClick={handleNextStep}>
              Next: Education
            </button>
          </div>

          {/* Bottom Bar for Mobile */}
          <div className="WorkHistoryIntro_bottomBar">
            <button
              className="WorkHistoryIntro_bottomBarBtn WorkHistoryIntro_nextBtnMobile"
              onClick={handleNextStep}
              type="button"
            >
              Next: Education
            </button>
          </div>
        </div>
      )}

      <PreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        resumeData={resumeData}
      />
    </div>
  );
};

export default WorkHistory;
