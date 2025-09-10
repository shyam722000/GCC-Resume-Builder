import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Uploadresume.css";
import resumeIcon from "../../IMAGES/resumeIcon.png";
import resumeCheckIcon from "../../IMAGES/resumeIcon.png";
import GlobalHeader from "../../components/Header/Header";

function Uploadresume() {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const navigate = useNavigate();

  // Utility function to truncate long filenames
  const truncateFilename = (filename, maxLength = 30) => {
    if (filename.length <= maxLength) return filename;
    const extension = filename.split('.').pop();
    const nameWithoutExtension = filename.substring(0, filename.lastIndexOf('.'));
    const truncatedName = nameWithoutExtension.substring(0, maxLength - extension.length - 3) + "...";
    return `${truncatedName}.${extension}`;
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    if (!isDragging) {
      setIsDragging(true); // Always show drag feedback, even if a file is selected
    }
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file); // Always update the file, even if one is already selected
    }
  };

  const handleContinue = () => {
    navigate("/ResumeParsing");
  };

  const handleback = () => {
    navigate("/Choose-your-resumeflow");
  };

  return (
    <div className="uploade-resume-main">
      <GlobalHeader noBg />
      <div className="uplod-resume-body">
        <div className="uplode-resume-body-main">
          <div className="uplod-resume-body-heder">
            <div className="uplod-resume-body-title">
              <p className="resume-title">
                {selectedFile ? "Ready for upload!" : "Import existing resume"}
              </p>
            </div>
            {!selectedFile && (
              <div className="uplod-resume-body-sub-title">
                <p>
                  Upload a former resume, and we'll pull and sort all the
                  information for you to revise and update.
                </p>
              </div>
            )}
          </div>
          <div
            className={`uplod-resume-input-box-main ${
              selectedFile ? "file-selected" : ""
            } ${isDragging ? "dragging" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="uplod-resume-input-box-resume-icon">
              <img
                src={selectedFile ? resumeCheckIcon : resumeIcon}
                alt="Resume Icon"
              />
            </div>

            {!selectedFile ? (
              <>
                <div className="uplod-resume-input-box-content">
                  <div className="uplod-resume-input-box-title">
                    <p><strong>Drag and drop a file here</strong></p>
                  </div>
                  <div className="uplod-resume-input-box-sub-title">
                    <p>
                      You can upload DOC, DOCX, PDF, HTML, RTF, TXT, or paste
                      your resume
                    </p>
                  </div>
                </div>

                <div
                  className="uplod-resume-input-box-browes-btn browse-btn"
                  onClick={() => fileInputRef.current.click()}
                >
                  <p>Browse</p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="uploaded-file-details">
                  <p>
                    <strong>File Selected:</strong> “{selectedFile ? truncateFilename(selectedFile.name) : ""}”
                  </p>
                  <p>We are all set! Let's polish your resume!</p>
                </div>

                <div
                  className="uplod-resume-input-box-select-new-file-btn select-new-file-btn"
                  onClick={() => fileInputRef.current.click()}
                >
                  <p>Select New File</p>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />
                </div>
              </>
            )}
          </div>
          <div className="uplod-resume-footer-main">
            {!selectedFile ? (
              <>
                <div className="uplod-resume-footer-title">
                  <p>Or you can always build a new resume from scratch.</p>
                </div>
                <div className="uplod-resume-footer-buttons">
                  <button className="footer-back-btn" onClick={handleback}>Back</button>
                </div>
              </>
            ) : (
              <div className="uplod-resume-footer-buttons">
                <button className="footer-back-btn" onClick={handleback}>Back</button>
                <button className="footer-continue-btn" onClick={handleContinue}>Continue</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Uploadresume;