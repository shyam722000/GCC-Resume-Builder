import React from "react";
import "./Pro_WritewithAi.css";

const Pro_WritewithAi = ({ trigger, onClose }) => {
  // if (!trigger) return null;

  return (
    <div className="pro-write-ai-popup-overlay" onClick={onClose}>
      <div className="pro-write-ai-popup-container" onClick={(e) => e.stopPropagation()}>
        <div className="pro-write-ai-popup-header">
          <button className="pro-write-ai-popup-close" onClick={onClose}>✖</button>
        </div>

        <div className="pro-write-ai-popup-body">
          <div className="pro-write-ai-popup-left">
            <h3 className="pro-write-ai-popup-subtitle">Select the sentence you want to rewrite with AI</h3>
            <div className="pro-write-ai-popup-content-left">
              <div className="pro-write-ai-popup-item">
                <button className="pro-write-ai-popup-enhance">Enhance</button>
                <p className="pro-write-ai-popup-text">
                  Enhanced manufacturing processes by implementing automated quality control systems, 
                  resulting in a 20% reduction in defects and improving overall product reliability.
                </p>
              </div>
              <div className="pro-write-ai-popup-item">
                <button className="pro-write-ai-popup-enhance">Enhance</button>
                <p className="pro-write-ai-popup-text">
                  Implemented a cost-saving measure by optimizing the design of a mechanical component, 
                  resulting in a 10% reduction in manufacturing costs without compromising performance.
                </p>
              </div>
              <div className="pro-write-ai-popup-item">
                <button className="pro-write-ai-popup-enhance">Enhance</button>
                <p className="pro-write-ai-popup-text">
                  Implemented a cost-saving measure by optimizing the design of a mechanical component, 
                  resulting in a 10% reduction in manufacturing costs without compromising performance.
                </p>
              </div>
              <div className="pro-write-ai-popup-item">
                <button className="pro-write-ai-popup-enhance">Enhance</button>
                <p className="pro-write-ai-popup-text">
                  Implemented a cost-saving measure by optimizing the design of a mechanical component, 
                  resulting in a 10% reduction in manufacturing costs without compromising performance.
                </p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="pro-write-ai-popup-right">
            <h3 className="pro-write-ai-popup-subtitle">Enhanced Suggestions</h3>
            <p className="sub-heading">Select the enhanced phrase to replace with</p>
            <div className="pro-write-ai-popup-content">
              <label className="pro-write-ai-popup-suggestion">
                <input type="radio" name="enhanced-option" />
                <p className="pro-write-ai-popup-text">
                  Strengthened manufacturing efficiency by introducing automated quality control, 
                  reducing defects by 20%.
                </p>
              </label>
              <label className="pro-write-ai-popup-suggestion">
                <input type="radio" name="enhanced-option" />
                <p className="pro-write-ai-popup-text">
                  Improved defect detection through automation, reducing defects by 20% and 
                  enhancing reliability.
                </p>
              </label>
            </div>

            {/* Right Footer */}
            <div className="pro-write-ai-popup-footer-right">
              <button className="pro-write-ai-popup-link">Keep original content</button>
              <button className="pro-write-ai-popup-replace">Replace</button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pro-write-ai-popup-footer">
          <button className="pro-write-ai-popup-link">Clear changes & exit</button>
          <button className="pro-write-ai-popup-save" onClick={onClose}>Save & Next</button>
        </div>
      </div>
    </div>
  );
};

export default Pro_WritewithAi;
