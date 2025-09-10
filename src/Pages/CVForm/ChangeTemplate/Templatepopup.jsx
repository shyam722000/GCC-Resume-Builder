import React, { useState, useContext, useEffect } from "react";
import "./Templatepopup.css";
import { IoMdCloseCircle } from "react-icons/io";
import { ResumeContext } from "../../../context/ResumeContext";
import fetchTemplates from "../../ChooseTemplate/TemplatesApi";
import loadingimage from "../../../IMAGES/loadingimage.png";

function TemplatePopup({ onClose }) {
  const { selectedTemplate, updateSelectedTemplate } =
    useContext(ResumeContext);

  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showLoading, setShowLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTemplates(setTemplates, setError, setLoading);

    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectTemplate = (template) => {
    console.log("Clicked Template:", template.id);
    updateSelectedTemplate(template.id);
    console.log("Selected Template Updated:", template.id);
  };

  return (
    <div className="template-popup-container">
      <div className="template-popup-main">
        <div className="template-popup-main-headers">
          <p>Select a template</p>
          <p onClick={onClose} className="template-popup-close">
            <IoMdCloseCircle />
          </p>
        </div>
        <div className="template-popup-body">
          {showLoading ? (
            <div className="template-popup-loading">
              <img src={loadingimage} alt="" />
              <p>Loading... </p>
            </div>
          ) : error ? (
            <p>Error: {error}</p>
          ) : Array.isArray(templates) && templates.length > 0 ? (
            <div className="template-popup-grid">
              {templates.map((template) => (
                <div
                  key={template.id}
                  className={`template-popup-item ${
                    selectedTemplate === template.id ? "selected" : ""
                  }`}
                  onClick={() => handleSelectTemplate(template)}
                >
                  <img
                    src={template.thumbnail}
                    alt={template.name}
                    className="template-image"
                  />
                </div>
              ))}
            </div>
          ) : (
            <p>Error: Templates data is missing or empty</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default TemplatePopup;
