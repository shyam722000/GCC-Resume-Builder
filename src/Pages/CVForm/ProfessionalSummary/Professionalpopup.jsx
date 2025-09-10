import React from "react";
import "./professionalpopup.css";
import hr from "../../../IMAGES/professional-summary.png";

function ProfessionalPopup({ onClose, onGenerate, isGenerating }) {
  return (
    <div className="professional-popup-overlay">
      <div className="professional-popup-container">
        <div className="professional-popup-main">
          <div className="professional-popup-inner-div">
            <div className="professional-popup-top">
              <div className="professional-popup-top-left"></div>
              <div className="professional-popup-image">
                <img src={hr} alt="Professional Summary" />
              </div>
              <div className="professional-popup-top-right">
                {/* ✅ Close Popup when 'X' is clicked */}
                <p onClick={onClose} className="close-button">X</p>
              </div>
            </div>
            <div className="professional-popup-bottom">
              <div className="professional-popup-bottom-header">
                <p>We've got some ideas for your professional summary</p>
              </div>
              <div className="professional-popup-bottom-content">
                <p>
                  Generate an AI-personalized summary; the AI will analyze your
                  work history and skills to provide the result. If you're
                  unhappy with AI's response, you can choose
                  professionally-written content from the right-hand side or
                  write your own.
                </p>
              </div>

              <div className="professional-popup-bottom-footer">
                {/* ✅ Close Popup when 'Not Now' is clicked */}
                <button className="professional-popup-btn-1" onClick={onClose}>
                  Not Now
                </button>
                {/* ✅ Close Popup when 'Yes, generate' is clicked */}
                <button 
                className="professional-popup-btn-2" 
                onClick={onGenerate} 
                disabled={isGenerating}
              >
                {isGenerating ? 'Generating...' : 'Yes, generate'}
              </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfessionalPopup;
