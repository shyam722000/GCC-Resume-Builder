import React from "react";
import ResumeTemplates from "../../Pages/Templates/ResumeTemplates";
import "./PreviewModal.css";
import { downloadResumeAsPDF } from "../../utils/downloadResume";

const PreviewModal = ({ isOpen, onClose, resumeData, selectedTemplate }) => {
  if (!isOpen) return null;


  return (
    <div className="previewModal-overlay">
      <div className="previewModal-content">
        <div className="previewModal-header">
          <p>Resume Preview</p>
          <button className="previewModal-close" onClick={onClose}>
            X
          </button>
        </div>

        <div className="previewModal-resumePreview">
          <ResumeTemplates
            resumeData={resumeData}
            selectedTemplate={selectedTemplate}
          />
        </div>
      </div>
    </div>
  );
};

export default PreviewModal;