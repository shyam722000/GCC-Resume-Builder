// components/ResumePreviewPage.js
import React, { useContext, useRef } from "react";
import ResumeTemplates from "../../../src/Pages/Templates/ResumeTemplates"; // Adjust path
import { ResumeContext } from "../../context/ResumeContext";
import "./ResumePreviewPage.css";

const ResumePreviewPage = () => {
  const { resumeData, setResumeData } = useContext(ResumeContext);
  const resumeRef = useRef(null);

  const handleTemplateChange = (template) => {
    setResumeData((prev) => ({ ...prev, selectedTemplate: template }));
  };

  return (
    <div className="resume-preview-page">
      <h1>Resume Preview</h1>
      <div className="template-selector">
        <label>Select Template: </label>
        <select
          value={resumeData.selectedTemplate}
          onChange={(e) => handleTemplateChange(e.target.value)}
        >
          <option value="template1">Kerala</option>
          <option value="template2">Tamilnadu</option>
          <option value="template3">Karnataka</option>
          <option value="template4">Goa</option>
          <option value="template5">Delhi</option>
          <option value="template6">Dubai</option>
        </select>
      </div>
      <div className="preview-container">
        <ResumeTemplates
          isSmallPreview={false} // Set to true for thumbnail view
          pageBreak={true}
          resumeRef={resumeRef}
        />
      </div>
    </div>
  );
};

export default ResumePreviewPage;