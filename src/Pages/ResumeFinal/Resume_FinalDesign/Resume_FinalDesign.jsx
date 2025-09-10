import React, { useState, useContext, useEffect, useRef } from "react";
import "./Resume_FinalDesign.css";
import Sidebartwo from "../Sidebartwo";
import undo from "../../../IMAGES/undo.png";
import forward from "../../../IMAGES/forward.png";
import closeIcone from "../../../IMAGES/close.png";
import docsicon from "../../../IMAGES/docs.png";
import { ResumeContext } from "../../../context/ResumeContext";
import ResumeTemplates from "../../Templates/ResumeTemplates";
import { templates } from "../../ResumeTemplateData.JSX";
import {
  AiOutlineAppstore,
} from "react-icons/ai";
import TemplatePopup from "../../CVForm/ChangeTemplate/Templatepopup";
import logo from "../../../IMAGES/logo/svgtopng/one.png";
import { FiPlus } from "react-icons/fi";
import { HexColorPicker } from "react-colorful";
import { FaPen, FaDownload, FaEye, FaBars } from "react-icons/fa";

function ResumeFormdesign() {
  const {
    resumeData,
    selectedTemplate,
    setResumeData,
    updateSelectedColors,
    capitalizationMode,
    updateCapitalizationMode,
    updateSelectedFont,
    selectedFontSize,
    selectedSubheadingFontSize,
    updateFontSize,
    updateSelectedDateFormat,
    updateIconStyle,
    lineHeight,
    updateLineHeight,
  } = useContext(ResumeContext);


  const [history, setHistory] = useState([resumeData]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [activeSize, setActiveSize] = useState("A4");
  const [showPageNumber, setShowPageNumber] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState("dd/mm/yyyy");
  const [primaryColor, setPrimaryColor] = useState(resumeData.primaryColor || "#1e90ff");
  const [secondaryColor, setSecondaryColor] = useState(resumeData.secondaryColor || "#000000");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [activeTab, setActiveTab] = useState("primary");
  const [selectedColorName, setSelectedColorName] = useState("Dodger Blue");
  const [activeTemplate, setActiveTemplate] = useState(selectedTemplate || templates[0].id);
  const [isTemplatePopupOpen, setIsTemplatePopupOpen] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const colorInputRef = useRef(null);
  const colorPickerRef = useRef(null);
  const sidebarRef = useRef(null);

  const dualColorPalette = [
    { id: "dodgerblue", hex: "#1e90ff", outerHex: "#000000", name: "Dodger Blue" },
    { id: "gray", hex: "#6f7878", outerHex: "#000000", name: "Gray" },
    { id: "mediumseagreen", hex: "#3cb371", outerHex: "#124f44", name: "Medium Sea Green" },
    { id: "orange", hex: "#f96b07", outerHex: "#8a0202", name: "Orange" },
    { id: "skyblue", hex: "#56acf2", outerHex: "#002b7f", name: "Sky Blue" },
    { id: "royalblue", hex: "#3c6df0", outerHex: "#19273c", name: "Royal Blue" },
    { id: "orange2", hex: "#f96b07", outerHex: "#002b7f", name: "Orange 2" },
    { id: "purple", hex: "#951dc4", outerHex: "#501e58", name: "Purple" },
    { id: "cyan", hex: "#00b6cb", outerHex: "#343334", name: "Cyan" },
    { id: "gold", hex: "#c4881c", outerHex: "#19273c", name: "Gold" },
  ];

  const singleColorPalette = [
    { id: "dodgerblue", hex: "#1e90ff", name: "Dodger Blue" },
    { id: "gray", hex: "#6f7878", name: "Gray" },
    { id: "mediumseagreen", hex: "#3cb371", name: "Medium Sea Green" },
    { id: "orange", hex: "#f96b07", name: "Orange" },
    { id: "skyblue", hex: "#56acf2", name: "Sky Blue" },
    { id: "royalblue", hex: "#3c6df0", name: "Royal Blue" },
    { id: "orange2", hex: "#f96b07", name: "Orange 2" },
    { id: "purple", hex: "#951dc4", name: "Purple" },
    { id: "cyan", hex: "#00b6cb", name: "Cyan" },
    { id: "gold", hex: "#c4881c", name: "Gold" },
  ];

  useEffect(() => {
    if (JSON.stringify(history[historyIndex]) !== JSON.stringify(resumeData)) {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(resumeData);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  }, [resumeData]);

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setResumeData(history[newIndex]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setResumeData(history[newIndex]);
    }
  };

  const handleChangeTemplateClick = () => {
    setIsTemplatePopupOpen(true);
  };
  const handleClosePopupTemplate = () => {
    setIsTemplatePopupOpen(false);
  };

  // Get or set template-specific colors
  const getTemplateColors = () => {
    return resumeData.templateColors?.[activeTemplate] || {
      primaryColor: "#1e90ff",
      secondaryColor: "#000000",
    };
  };

  const updateTemplateColors = (primary, secondary) => {
    setResumeData((prevData) => ({
      ...prevData,
      templateColors: {
        ...prevData.templateColors,
        [activeTemplate]: {
          primaryColor: primary,
          secondaryColor: secondary,
        },
      },
    }));
  };

  const handleColorChange = (colorCode, colorName, outerHex = null) => {
    const isDualColor = ["template1", "template5"].includes(activeTemplate);
    const newPrimary = colorCode;
    const newSecondary = outerHex || "#000000";

    setPrimaryColor(newPrimary);
    setSecondaryColor(newSecondary);
    updateTemplateColors(newPrimary, newSecondary);
    updateSelectedColors(newPrimary, isDualColor ? newSecondary : "#000000");
    setSelectedColorName(colorName || (isDualColor ? "Custom Primary" : "Custom"));
  };

  const handleHexChange = (value) => {
    const val = value.startsWith("#") ? value : `#${value}`;
    if (/^#?[0-9A-Fa-f]{0,6}$/.test(val)) {
      const isDualColor = ["template1", "template5"].includes(activeTemplate);
      if (activeTab === "primary") {
        setPrimaryColor(val);
        if (val.length === 7) {
          updateTemplateColors(val, secondaryColor);
          updateSelectedColors(val, isDualColor ? secondaryColor : "#000000");
          setSelectedColorName("Custom Primary");
        }
      } else if (activeTab === "secondary" && isDualColor && val.length === 7) {
        setSecondaryColor(val);
        updateTemplateColors(primaryColor, val);
        updateSelectedColors(primaryColor, val);
        setSelectedColorName("Custom Secondary");
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        !event.target.closest(".mobile-menu-icon")
      ) {
        setIsSidebarOpen(false);
      }
      if (
        colorPickerRef.current &&
        !colorPickerRef.current.contains(event.target) &&
        !event.target.closest(".custom-color-display") &&
        !event.target.closest(".react-colorful") &&
        !event.target.closest(".color-tab-button")
      ) {
        setShowColorPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const getContrastColor = (hexColor) => {
    if (!hexColor) return "#000000";
    const rgb = parseInt(hexColor.substring(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? "#0a62ae" : "#0a0a0a";
  };

  const handleIconStyleChange = (style) => {
    updateIconStyle(style);
  };

  const handleTemplateSelect = (templateId) => {
    setActiveTemplate(templateId);
    setResumeData((prevData) => ({
      ...prevData,
      selectedTemplate: templateId,
    }));
    localStorage.setItem("selectedTemplate", templateId);

    // Reset colors to template-specific values or defaults
    const templateColors = resumeData.templateColors?.[templateId] || {
      primaryColor: "#1e90ff",
      secondaryColor: "#000000",
    };
    const isDualColor = ["template1", "template5"].includes(templateId);
    setPrimaryColor(templateColors.primaryColor);
    setSecondaryColor(templateColors.secondaryColor);
    updateSelectedColors(templateColors.primaryColor, isDualColor ? templateColors.secondaryColor : "#000000");
    setActiveTab(isDualColor ? "primary" : "primary"); // Reset tab if needed
  };

  const [username, setUsername] = useState("Guest");

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) {
      setUsername(storedName);
    }
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Sync colors on mount or template change
  useEffect(() => {
    const { primaryColor: templatePrimary, secondaryColor: templateSecondary } = getTemplateColors();
    setPrimaryColor(templatePrimary);
    setSecondaryColor(templateSecondary);
    updateSelectedColors(templatePrimary, ["template1", "template5"].includes(activeTemplate) ? templateSecondary : "#000000");
  }, [activeTemplate, resumeData.templateColors]);

  return (
    <div className="resume-design-container">
      <header className="resume-design-overview-header">
        <img src={logo} alt="Logo" />
        <div className="resume-design-user">
          <div className="mobile-menu-icon-header" onClick={toggleSidebar}>
            <FaBars size={24} />
          </div>
        </div>
      </header>
      <div className="resume-final-design-body-container">
        <div
          ref={sidebarRef}
          className={`resume-design-sidebar ${isSidebarOpen ? "open" : ""}`}
        >
          <Sidebartwo />
          <div className="mobile-sidebar-close" onClick={toggleSidebar}>
            <img src={closeIcone} alt="Close" />
          </div>
        </div>

        <div className="desktop-content">
          <div className="resume-design-design">
            <div className="resume-design-undo-redo-btn-main">
              <div className="resume-design-undo-redo-btn-sub">
                <div
                  className={`resume-design-undo-redo-btn ${historyIndex === 0 ? "disabled" : ""}`}
                  onClick={handleUndo}
                >
                  <img src={undo} alt="Undo" />
                </div>
                <div
                  className={`resume-design-undo-redo-btn ${historyIndex === history.length - 1 ? "disabled" : ""}`}
                  onClick={handleRedo}
                >
                  <img src={forward} alt="Redo" />
                </div>
              </div>
              <div className="resume-design-save-log">
                <p>Saved</p>
              </div>
            </div>

            <div className="resume-design-colours-main">
                  <div className="resume-design-colours-name">
  <p>
    Color: <strong>{selectedColorName}</strong>
  </p>
  <p
    className="cursor-pointer text-blue-600 underline ml-4"
    onClick={() => {
      updateSelectedColors("", "");
      setPrimaryColor("");
      setSecondaryColor("");
      setSelectedColorName("Default");
      setActiveTab("primary");
    }}
  >
    Default
  </p>
</div>
              <div className={`resume-design-colours ${["template1", "template5"].includes(activeTemplate) ? "dual-color" : "single-color"}`}>
                {["template1", "template5"].includes(activeTemplate) ? (
                  <>
                    <div className="resume-design-colours-row1">
                      {dualColorPalette.slice(0, 5).map((color) => (
                        <div
                          key={color.id}
                          className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                          style={{ background: `linear-gradient(225deg, ${color.outerHex} 50%, ${color.hex} 50%)` }}
                          onClick={() => handleColorChange(color.hex, color.name, color.outerHex)}
                        ></div>
                      ))}
                    </div>
                    <div className="resume-design-colours-row1">
                      {dualColorPalette.slice(5).map((color) => (
                        <div
                          key={color.id}
                          className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                          style={{ background: `linear-gradient(225deg, ${color.outerHex} 50%, ${color.hex} 50%)` }}
                          onClick={() => handleColorChange(color.hex, color.name, color.outerHex)}
                        ></div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="resume-design-colours-row1">
                      {singleColorPalette.slice(0, 5).map((color) => (
                        <div
                          key={color.id}
                          className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                          style={{ backgroundColor: color.hex }}
                          onClick={() => handleColorChange(color.hex, color.name)}
                        ></div>
                      ))}
                    </div>
                    <div className="resume-design-colours-row1">
                      {singleColorPalette.slice(5).map((color) => (
                        <div
                          key={color.id}
                          className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                          style={{ backgroundColor: color.hex }}
                          onClick={() => handleColorChange(color.hex, color.name)}
                        ></div>
                      ))}
                    </div>
                  </>
                )}

                <div className="resume-design-colours-wrapper" style={{ position: "relative", marginTop: "10px" }}>
                  <div>
                    <p className="custom-color-label">Select Color:</p>
                    <div
                      className="custom-color-display"
                      style={{
                        width: "35px",
                        height: "35px",
                        cursor: "pointer",
                        position: "relative",
                        border: "1px solid black",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: ["template1", "template5"].includes(activeTemplate)
                          ? `linear-gradient(225deg, ${secondaryColor} 50%, ${primaryColor} 50%)`
                          : primaryColor,
                      }}
                      onClick={() => setShowColorPicker(!showColorPicker)}
                    >
                      <FiPlus
                        className="edit-icon"
                        style={{
                          color: getContrastColor(["template1", "template5"].includes(activeTemplate) ? primaryColor : primaryColor),
                          fontSize: "14px",
                          fontWeight: "bold",
                        }}
                      />
                    </div>
                  </div>

                  {showColorPicker && (
                    <div
                      ref={colorPickerRef}
                      className="color-picker-dropdown"
                      style={{
                        position: "absolute",
                        top: "40px",
                        left: "0",
                        backgroundColor: "#fff",
                        border: "1px solid #ccc",
                        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                        padding: "8px",
                        zIndex: 1000,
                        width: "180px",
                      }}
                    >
                      <div className="custom-color-picker">
                        <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                          <button
                            className="color-tab-button"
                            onClick={() => setActiveTab("primary")}
                            style={{
                              background: activeTab === "primary" ? "#e0e0e0" : "transparent",
                              padding: "5px",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                              fontSize: "10px",
                            }}
                          >
                            Primary
                          </button>
                          {["template1", "template5"].includes(activeTemplate) && (
                            <button
                              className="color-tab-button"
                              onClick={() => setActiveTab("secondary")}
                              style={{
                                background: activeTab === "secondary" ? "#e0e0e0" : "transparent",
                                padding: "5px",
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                                fontSize: "10px",
                              }}
                            >
                              Secondary
                            </button>
                          )}
                        </div>
                        <label
                          className="color-label"
                          style={{
                            fontSize: "10px",
                            marginBottom: "4px",
                            display: "block",
                            color: "#202124",
                          }}
                        >
                          {activeTab === "primary" ? "PRIMARY COLOR PICKER" : "SECONDARY COLOR PICKER"}
                        </label>
                        <HexColorPicker
                          color={activeTab === "primary" ? primaryColor : secondaryColor}
                          onChange={(color) => {
                            if (activeTab === "primary") {
                              setPrimaryColor(color);
                              updateTemplateColors(color, secondaryColor);
                              updateSelectedColors(color, ["template1", "template5"].includes(activeTemplate) ? secondaryColor : "#000000");
                            } else if (activeTab === "secondary" && ["template1", "template5"].includes(activeTemplate)) {
                              setSecondaryColor(color);
                              updateTemplateColors(primaryColor, color);
                              updateSelectedColors(primaryColor, color);
                            }
                            setSelectedColorName(`${activeTab === "primary" ? "Custom Primary" : "Custom Secondary"}`);
                          }}
                          style={{ width: "100%", height: "100px" }}
                        />
                        <div
                          className="hex-input"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            marginTop: "8px",
                          }}
                        >
                          <label style={{ fontSize: "10px", color: "#666" }}>
                            HEX
                          </label>
                          <input
                            type="text"
                            value={activeTab === "primary" ? primaryColor : secondaryColor}
                            onChange={(e) => handleHexChange(e.target.value)}
                            style={{
                              width: "100px",
                              padding: "4px",
                              borderRadius: "4px",
                              fontSize: "10px",
                            }}
                            placeholder="#FFFFFF"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="resume-design-capitalization">
              <p>Headline Capitalization</p>
              <div className="resume-design-capitalize-section">
                <div className="capitalize-option">
                  <button
                    className={`btn-normal ${capitalizationMode === "normal" ? "active" : ""}`}
                    onClick={() => updateCapitalizationMode("normal")}
                  >
                    X
                  </button>
                  <span
                    className="capitalize-label"
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: capitalizationMode === "normal" ? "bold" : "normal",
                    }}
                  >
                    Default
                  </span>
                </div>
                <div className="capitalize-option">
                  <button
                    className={`btn-capitalize ${capitalizationMode === "capitalize" ? "active" : ""}`}
                    onClick={() => updateCapitalizationMode("capitalize")}
                  >
                    Aa
                  </button>
                  <span
                    className="capitalize-label"
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: capitalizationMode === "capitalize" ? "bold" : "normal",
                    }}
                  >
                    Title case
                  </span>
                </div>
                <div className="capitalize-option">
                  <button
                    className={`btn-uppercase ${capitalizationMode === "uppercase" ? "active" : ""}`}
                    onClick={() => updateCapitalizationMode("uppercase")}
                  >
                    AA
                  </button>
                  <span
                    className="capitalize-label"
                    style={{
                      fontSize: "0.6rem",
                      fontWeight: capitalizationMode === "uppercase" ? "bold" : "normal",
                    }}
                  >
                    Uppercase
                  </span>
                </div>
              </div>
            </div>

            <div className="resume-design-font-main">
              <div className="resume-desig-font-title">
                <p>Font</p>
              </div>
              <select
                className="resume-desig-font-select"
                value={resumeData.selectedFont}
                onChange={(e) => updateSelectedFont(e.target.value)}
              >
                <option value="Arial">Arial</option>
                <option value="Roboto">Roboto</option>
                <option value="Poppins">Poppins</option>
                <option value="TimesNewRoman">Times New Roman</option>
                <option value="Georgia">Georgia</option>
                <option value="Verdana">Verdana</option>
                <option value="Rubik">Rubik</option>
                <option value="Volkhov">Volkhov</option>
                <option value="Exo2">Exo 2</option>
                <option value="Montserrat">Montserrat</option>
                <option value="Calibri">Calibri</option>
                <option value="Tahoma">Tahoma</option>
                <option value="Garamond">Garamond</option>
                <option value="GillSans">Gill Sans</option>
              </select>
            </div>

            <div className="resume-design-font-size">
              <p>Text Font Size: {resumeData.selectedFontSize}px</p>
              <input
                type="range"
                min="7"
                max="11"
                step="0.5"
                value={resumeData.selectedFontSize || 7}
                onChange={(e) => updateFontSize("normal", parseFloat(e.target.value))}
                className="font-size-slider"
              />
            </div>

            <div className="resume-design-font-size">
              <p>Subheading Font Size: {resumeData.selectedSubheadingFontSize}px</p>
              <input
                type="range"
                min="10"
                max="14"
                step="0.5"
                value={resumeData.selectedSubheadingFontSize || 10}
                onChange={(e) => updateFontSize("subheading", parseFloat(e.target.value))}
                className="font-size-slider"
              />
            </div>

            <div className="resume-design-line-spacing">
              <p>Line Spacing: {resumeData.lineHeight}</p>
              <input
                type="range"
                step="0.1"
                min="1.2"
                max="3"
                value={resumeData.lineHeight ?? 1.2}
                onChange={(e) => {
                  const newLineHeight = parseFloat(e.target.value);
                  updateLineHeight(newLineHeight);
                }}
                className="line-spacing-slider"
              />
            </div>

            <div className="resuem-design-icon-main">
              <p>Icon Style</p>
              <div className="resuem-design-icon-options">
                <div
                  className={`resuem-design-icon-option ${resumeData.iconStyle === "none" ? "active" : ""}`}
                  onClick={() => handleIconStyleChange("none")}
                >
                  X
                </div>
                <div
                  className={`resuem-design-icon-option ${resumeData.iconStyle === "default" ? "active" : ""}`}
                  onClick={() => handleIconStyleChange("default")}
                >
                  <img src={docsicon} alt="Icon" />
                </div>
              </div>
            </div>

            <div className="resume-design-date-format">
              <p>
                Date Format: <span className="selected-format">{resumeData.selectedDateFormat || "dd/mm/yyyy"}</span>
              </p>
              <select
                className="date-format-dropdown"
                value={resumeData.selectedDateFormat || "dd/mm/yyyy"}
                onChange={(e) => updateSelectedDateFormat(e.target.value)}
              >
                <option value="dd/mm/yyyy">dd/mm/yyyy</option>
                <option value="mm/dd/yyyy">mm/dd/yyyy</option>
                <option value="yyyy-mm-dd">yyyy-mm-dd</option>
                <option value="mm-yyyy">mm-yyyy</option>
                <option value="yyyy">yyyy</option>
              </select>
            </div>
          </div>

          <div className="resume-design-resume-overview-main">
            <div className="resume-design-resume-overview-mainconatiner">
              <div className="resume-design-resume-overview-heder">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className={`resume-design-resume-template ${activeTemplate === template.id ? "selected-template" : ""}`}
                    onClick={() => handleTemplateSelect(template.id)}
                  >
                    <img src={template.image} alt={template.name} className="template-thumbnail" />
                  </div>
                ))}
              </div>
              <div className="templatenamecontainer">
                {templates.find((temp) => temp.id === activeTemplate)?.name ? (
                  <p className="templatenamecontainerNmae">
                    Template: {templates.find((temp) => temp.id === activeTemplate).name}
                  </p>
                ) : (
                  <p className="selectnew">Select a template</p>
                )}
                <p className="templatenamecontainerviewalltemplate" onClick={handleChangeTemplateClick}>
                  <AiOutlineAppstore size={18} style={{ marginRight: "5px" }} />
                  View all templates
                </p>
              </div>
            </div>
            {isTemplatePopupOpen && <TemplatePopup onClose={handleClosePopupTemplate} />}
            <div className="resume-design-resume-overview">
              <ResumeTemplates selectedTemplate={selectedTemplate} resumeData={resumeData} />
            </div>
          </div>
        </div>

        <div className="mobile-content">
          {!showPreview ? (
            <div className="resume-design-design">
              <div className="resume-design-undo-redo-btn-main">
                <div className="resume-design-undo-redo-btn-sub">
                  <div className="resume-design-undo-redo-btn">
                    <img src={undo} alt="Undo" />
                  </div>
                  <div className="resume-design-undo-redo-btn">
                    <img src={forward} alt="Redo" />
                  </div>
                </div>
                <div className="resume-design-save-log">
                  <p>Saved</p>
                </div>
              </div>

              <div className="resume-design-colours-main">
                  <div className="resume-design-colours-name">
  <p>
    Color: <strong>{selectedColorName}</strong>
  </p>
  <p
    className="cursor-pointer text-blue-600 underline ml-4"
    onClick={() => {
      updateSelectedColors("", "");
      setPrimaryColor("");
      setSecondaryColor("");
      setSelectedColorName("Default");
      setActiveTab("primary");
    }}
  >
    Default
  </p>
</div>
                <div className={`resume-design-colours ${["template1", "template5"].includes(activeTemplate) ? "dual-color" : "single-color"}`}>
                  {["template1", "template5"].includes(activeTemplate) ? (
                    <>
                      <div className="resume-design-colours-row1">
                        {dualColorPalette.slice(0, 5).map((color) => (
                          <div
                            key={color.id}
                            className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                            style={{ background: `linear-gradient(225deg, ${color.outerHex} 50%, ${color.hex} 50%)` }}
                            onClick={() => handleColorChange(color.hex, color.name, color.outerHex)}
                          ></div>
                        ))}
                      </div>
                      <div className="resume-design-colours-row1">
                        {dualColorPalette.slice(5).map((color) => (
                          <div
                            key={color.id}
                            className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                            style={{ background: `linear-gradient(225deg, ${color.outerHex} 50%, ${color.hex} 50%)` }}
                            onClick={() => handleColorChange(color.hex, color.name, color.outerHex)}
                          ></div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="resume-design-colours-row1">
                        {singleColorPalette.slice(0, 5).map((color) => (
                          <div
                            key={color.id}
                            className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                            style={{ backgroundColor: color.hex }}
                            onClick={() => handleColorChange(color.hex, color.name)}
                          ></div>
                        ))}
                      </div>
                      <div className="resume-design-colours-row1">
                        {singleColorPalette.slice(5).map((color) => (
                          <div
                            key={color.id}
                            className={`resume-design-colour-${color.id} ${primaryColor === color.hex ? "selected" : ""}`}
                            style={{ backgroundColor: color.hex }}
                            onClick={() => handleColorChange(color.hex, color.name)}
                          ></div>
                        ))}
                      </div>
                    </>
                  )}

                  <div className="resume-design-colours-wrapper" style={{ position: "relative", marginTop: "10px" }}>
                    <div>
                      <p className="custom-color-label">Select Color:</p>
                      <div
                        className="custom-color-display"
                        style={{
                          width: "48px",
                          height: "48px",
                          cursor: "pointer",
                          position: "relative",
                          border: "2px solid black",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: ["template1", "template5"].includes(activeTemplate)
                            ? `linear-gradient(225deg, ${secondaryColor} 50%, ${primaryColor} 50%)`
                            : primaryColor,
                        }}
                        onClick={() => setShowColorPicker(!showColorPicker)}
                      >
                        <FiPlus
                          className="edit-icon"
                          style={{
                            color: getContrastColor(["template1", "template5"].includes(activeTemplate) ? primaryColor : primaryColor),
                            fontSize: "14px",
                          }}
                        />
                      </div>
                    </div>

                    {showColorPicker && (
                      <div
                        ref={colorPickerRef}
                        className="color-picker-dropdown"
                        style={{
                          position: "absolute",
                          top: "60px",
                          left: "0",
                          backgroundColor: "#fff",
                          border: "1px solid #ccc",
                          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                          padding: "8px",
                          zIndex: 1000,
                          width: "90vw",
                          maxWidth: "250px",
                          boxSizing: "border-box",
                        }}
                      >
                        <div className="custom-color-picker">
                          <div style={{ display: "flex", gap: "10px", marginBottom: "10px" }}>
                            <button
                              className="color-tab-button"
                              onClick={() => setActiveTab("primary")}
                              style={{
                                background: activeTab === "primary" ? "#e0e0e0" : "transparent",
                                padding: "5px",
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                              }}
                            >
                              Primary
                            </button>
                            {["template1", "template5"].includes(activeTemplate) && (
                              <button
                                className="color-tab-button"
                                onClick={() => setActiveTab("secondary")}
                                style={{
                                  background: activeTab === "secondary" ? "#e0e0e0" : "transparent",
                                  padding: "5px",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              >
                                Secondary
                              </button>
                            )}
                          </div>
                          <label
                            className="color-label"
                            style={{
                              fontSize: "10px",
                              marginBottom: "4px",
                              display: "block",
                              color: "#202124",
                            }}
                          >
                            {activeTab === "primary" ? "PRIMARY COLOR PICKER" : "SECONDARY COLOR PICKER"}
                          </label>
                          <HexColorPicker
                            color={activeTab === "primary" ? primaryColor : secondaryColor}
                            onChange={(color) => {
                              if (activeTab === "primary") {
                                setPrimaryColor(color);
                                updateTemplateColors(color, secondaryColor);
                                updateSelectedColors(color, ["template1", "template5"].includes(activeTemplate) ? secondaryColor : "#000000");
                              } else if (activeTab === "secondary" && ["template1", "template5"].includes(activeTemplate)) {
                                setSecondaryColor(color);
                                updateTemplateColors(primaryColor, color);
                                updateSelectedColors(primaryColor, color);
                              }
                              setSelectedColorName(`${activeTab === "primary" ? "Custom Primary" : "Custom Secondary"}`);
                            }}
                            style={{ width: "100%", height: "100px" }}
                          />
                          <div
                            className="hex-input"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              marginTop: "8px",
                            }}
                          >
                            <label style={{ fontSize: "10px", color: "#666" }}>
                              HEX
                            </label>
                            <input
                              type="text"
                              value={activeTab === "primary" ? primaryColor : secondaryColor}
                              onChange={(e) => handleHexChange(e.target.value)}
                              style={{
                                width: "100px",
                                padding: "4px",
                                borderRadius: "4px",
                                fontSize: "10px",
                              }}
                              placeholder="#FFFFFF"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="resume-design-capitalization">
                <p>Headline Capitalization</p>
                <div className="resume-design-capitalize-section">
                  <div className="capitalize-option">
                    <button
                      className={`btn-normal ${capitalizationMode === "normal" ? "active" : ""}`}
                      onClick={() => updateCapitalizationMode("normal")}
                    >
                      X
                    </button>
                    <span
                      className="capitalize-label"
                      style={{
                        fontSize: "0.6rem",
                        fontWeight: capitalizationMode === "normal" ? "bold" : "normal",
                      }}
                    >
                      Default
                    </span>
                  </div>
                  <div className="capitalize-option">
                    <button
                      className={`btn-capitalize ${capitalizationMode === "capitalize" ? "active" : ""}`}
                      onClick={() => updateCapitalizationMode("capitalize")}
                    >
                      Aa
                    </button>
                    <span
                      className="capitalize-label"
                      style={{
                        fontSize: "0.6rem",
                        fontWeight: capitalizationMode === "capitalize" ? "bold" : "normal",
                      }}
                    >
                      Title case
                    </span>
                  </div>
                  <div className="capitalize-option">
                    <button
                      className={`btn-uppercase ${capitalizationMode === "uppercase" ? "active" : ""}`}
                      onClick={() => updateCapitalizationMode("uppercase")}
                    >
                      AA
                    </button>
                    <span
                      className="capitalize-label"
                      style={{
                        fontSize: "0.6rem",
                        fontWeight: capitalizationMode === "uppercase" ? "bold" : "normal",
                      }}
                    >
                      Uppercase
                    </span>
                  </div>
                </div>
              </div>

              <div className="resume-design-font-main">
                <div className="resume-desig-font-title">
                  <p>Font</p>
                </div>
                <select
                  className="resume-desig-font-select"
                  value={resumeData.selectedFont}
                  onChange={(e) => updateSelectedFont(e.target.value)}
                >
                  <option value="Arial">Arial</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Poppins">Poppins</option>
                  <option value="TimesNewRoman">Times New Roman</option>
                  <option value="Georgia">Georgia</option>
                  <option value="Verdana">Verdana</option>
                  <option value="Rubik">Rubik</option>
                  <option value="Volkhov">Volkhov</option>
                  <option value="Exo2">Exo 2</option>
                  <option value="Montserrat">Montserrat</option>
                  <option value="Calibri">Calibri</option>
                  <option value="Tahoma">Tahoma</option>
                  <option value="Garamond">Garamond</option>
                  <option value="GillSans">Gill Sans</option>
                </select>
              </div>

              <div className="resume-design-font-size">
                <p>Text Font Size: {resumeData.selectedFontSize} px</p>
                <input
                  type="range"
                  min="7"
                  max="11"
                  step="0.5"
                  value={resumeData.selectedFontSize || 7}
                  onChange={(e) => updateFontSize("normal", parseFloat(e.target.value))}
                  className="font-size-slider"
                />
              </div>

              <div className="resume-design-font-size">
                <p>Subheading Font Size: {resumeData.selectedSubheadingFontSize}px</p>
                <input
                  type="range"
                  min="10"
                  max="14"
                  step="0.5"
                  value={resumeData.selectedSubheadingFontSize || 10}
                  onChange={(e) => updateFontSize("subheading", parseFloat(e.target.value))}
                  className="font-size-slider"
                />
              </div>

              <div className="resume-design-line-spacing">
                <p>Line Spacing: {resumeData.lineHeight}</p>
                <input
                  type="range"
                  step="0.1"
                  min="1.2"
                  max="3"
                  value={resumeData.lineHeight ?? 1.2}
                  onChange={(e) => {
                    const newLineHeight = parseFloat(e.target.value);
                    updateLineHeight(newLineHeight);
                  }}
                  className="line-spacing-slider"
                />
              </div>

              <div className="resuem-design-icon-main">
                <p>Icon Style</p>
                <div className="resuem-design-icon-options">
                  <div
                    className={`resuem-design-icon-option ${resumeData.iconStyle === "none" ? "active" : ""}`}
                    onClick={() => handleIconStyleChange("none")}
                  >
                    X
                  </div>
                  <div
                    className={`resuem-design-icon-option ${resumeData.iconStyle === "default" ? "active" : ""}`}
                    onClick={() => handleIconStyleChange("default")}
                  >
                    <img src={docsicon} alt="Icon" />
                  </div>
                </div>
              </div>

              <div className="resume-design-date-format">
                <p>
                  Date Format: <span className="selected-format">{resumeData.selectedDateFormat || "dd/mm/yyyy"}</span>
                </p>
                <select
                  className="date-format-dropdown"
                  value={resumeData.selectedDateFormat || "dd/mm/yyyy"}
                  onChange={(e) => updateSelectedDateFormat(e.target.value)}
                >
                  <option value="dd/mm/yyyy">dd/mm/yyyy</option>
                  <option value="mm/dd/yyyy">mm/dd/yyyy</option>
                  <option value="yyyy-mm-dd">yyyy-mm-dd</option>
                  <option value="mm-yyyy">mm-yyyy</option>
                  <option value="yyyy">yyyy</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="resume-design-resume-overview-main">
              <div className="resume-design-resume-overview-mainconatiner">
                <div className="resume-design-resume-overview-heder">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className={`resume-design-resume-template ${activeTemplate === template.id ? "selected-template" : ""}`}
                      onClick={() => handleTemplateSelect(template.id)}
                    >
                      <img src={template.image} alt={template.name} className="template-thumbnail" />
                    </div>
                  ))}
                </div>
                <div className="templatenamecontainer">
                  {templates.find((temp) => temp.id === activeTemplate)?.name ? (
                    <p className="templatenamecontainerNmae">
                      Template: {templates.find((temp) => temp.id === activeTemplate).name}
                    </p>
                  ) : (
                    <p className="selectnew">Select a template</p>
                  )}
                  <p className="templatenamecontainerviewalltemplate" onClick={handleChangeTemplateClick}>
                    <AiOutlineAppstore size={18} style={{ marginRight: "5px" }} />
                    View all templates
                  </p>
                </div>
              </div>
              {isTemplatePopupOpen && <TemplatePopup onClose={handleClosePopupTemplate} />}
              <div className="resume-design-resume-overview">
                <ResumeTemplates selectedTemplate={selectedTemplate} resumeData={resumeData} />
              </div>
            </div>
          )}
        </div>

        <div className="mobile-bottom-bar">
          <div className={`bottom-bar-button ${!showPreview ? "active" : ""}`} onClick={() => setShowPreview(false)}>
            <FaPen size={16} />
            <span>Edit Section</span>
          </div>
          <div className={`bottom-bar-button ${showPreview ? "active" : ""}`} onClick={() => setShowPreview(true)}>
            <FaEye size={16} />
            <span>Preview</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeFormdesign;