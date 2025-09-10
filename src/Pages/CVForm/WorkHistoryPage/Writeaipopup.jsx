import React, { useState } from "react";
import "./Writeaipopup.css";
import { baseUrl, enhance } from "../../../utils/constants";
import axiosInstance from "../../../utils/axiosinstance";

const WriteAiPopup = ({ trigger, onClose, descriptionSentences, onSave }) => {
  if (!trigger) return null;

  const SUGGESTIONS = {
    Management: ["Project Management", "Management Role", "Team Leadership"],
    Development: [
      "Software Development",
      "Product Development",
      "Application Development",
    ],
    Analysis: ["Data Analysis", "Business Analysis", "Performance Analysis"],
    default: ["Improved Version", "Enhanced Description", "Refined Statement"],
  };

  const [selectedSentence, setSelectedSentence] = useState(null);
  const [enhancedSuggestions, setEnhancedSuggestions] = useState([]);
  const [selectedSuggestion, setSelectedSuggestion] = useState(null);
  const [updatedSentences, setUpdatedSentences] = useState([
    ...descriptionSentences,
  ]);
  const [loading, setLoading] = useState(false);
  // New state to track replaced sentences
  const [replacedSentences, setReplacedSentences] = useState(new Set());


   const enhanceSentence = async (sentence) => {
    try {
      const response = await axiosInstance.post(
        baseUrl+enhance,
        { sentence },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
  
      if (response.status === 200) {
        console.log("Enhanced Sentence:", response.data);
        return response.data; // or do whatever you want with it
      } else {
        console.error("Failed to enhance sentence");
        return null;
      }
    } catch (error) {
      console.error("Error enhancing sentence:", error);
      return null;
    }
  };

  const handleEnhanceClick =async (sentence) => {

    

    setSelectedSentence(sentence);
    setSelectedSuggestion(null);
    setLoading(true);
    setEnhancedSuggestions([]);

    try {
      const data = await enhanceSentence(sentence);
      if (data?.enhanced_versions?.length > 0) {
        setEnhancedSuggestions(data.enhanced_versions);
      } else {
        setEnhancedSuggestions([]);
      }
    } catch (error) {
      console.error("Error:", error);
      setEnhancedSuggestions([]);
    } finally {
      setLoading(false);
    }

    // setTimeout(() => {
    //   const trimmedSentence = sentence.trim().replace(/\.$/, "");
    //   const matchedSuggestions =
    //     SUGGESTIONS[trimmedSentence] || SUGGESTIONS["Analysis"] || [];
    //   setEnhancedSuggestions(matchedSuggestions);
    //   setLoading(false);
    // }, 2500);
  };

  const handleReplace = () => {
    if (!selectedSentence || !selectedSuggestion) return;

    const sentenceIndex = updatedSentences.indexOf(selectedSentence);
    if (sentenceIndex === -1) return;

    const newSentences = [...updatedSentences];
    newSentences[sentenceIndex] = selectedSuggestion;
    setUpdatedSentences(newSentences);
    // Mark the sentence as replaced
    setReplacedSentences((prev) => new Set(prev).add(sentenceIndex));
    setSelectedSentence(null);
    setSelectedSuggestion(null);
    setEnhancedSuggestions([]);
  };

  const handleSave = () => {
    // Ensure onSave sends the updated sentences as an array
    console.log("Saving updated sentences:", updatedSentences);
    onSave(updatedSentences);
  };

  return (
    <div className="write-ai-popup-overlay" onClick={onClose}>
      <div
        className="write-ai-popup-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="write-ai-popup-header">
          <button className="write-ai-popup-close" onClick={onClose}>
            ✖
          </button>
        </div>

        <div className="write-ai-popup-body">
          <div className="write-ai-popup-left">
            <h3 className="write-ai-popup-subtitle">
              Select the sentence you want to rewrite with AI
            </h3>
            <div className="write-ai-popup-content-left">
              {updatedSentences.map((sentence, index) => (
                <div className="write-ai-popup-item" key={index}>
                  <button
                    className="write-ai-popup-enhance"
                    onClick={() => handleEnhanceClick(sentence)}
                    disabled={
                      selectedSentence === sentence && loading
                        ? true
                        : replacedSentences.has(index) // Disable if sentence is replaced
                    }
                  >
                    {selectedSentence === sentence && loading
                      ? "Enhancing"
                      : "Enhance"}
                  </button>

                  <p className="write-ai-popup-text">{sentence}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="write-ai-popup-right">
            <h3 className="write-ai-popup-subtitle">Enhanced Suggestions</h3>

            <div className="write-ai-popup-content">
              {selectedSentence && loading ? (
                <div className="loading-container">
                  <p className="write-ai-popup-text">
                    Generating suggestions...
                  </p>
                  <div className="AIspinner"></div>
                </div>
              ) : selectedSentence && enhancedSuggestions.length > 0 ? (
                enhancedSuggestions.map((suggestion, index) => (
                  <label className="write-ai-popup-suggestion" key={index}>
                    <input
                      type="radio"
                      name="enhanced-option"
                      value={suggestion}
                      checked={selectedSuggestion === suggestion}
                      onChange={() => setSelectedSuggestion(suggestion)}
                    />
                    <p className="write-ai-popup-text">{suggestion}</p>
                  </label>
                ))
              ) : (
                <p className="write-ai-popup-text">
                  {selectedSentence ? "No suggestions available" : ""}
                </p>
              )}
            </div>

            <div className="write-ai-popup-footer-right">
              <button
                className="write-ai-popup-link"
                onClick={() => {
                  setSelectedSentence(null);
                  setEnhancedSuggestions([]);
                  setSelectedSuggestion(null);
                }}
              >
                Keep original content
              </button>
              <button
                className="write-ai-popup-replace"
                onClick={handleReplace}
                disabled={!selectedSuggestion}
              >
                Replace
              </button>
            </div>
          </div>
        </div>

        <div className="write-ai-popup-footer">
          <button
            className="write-ai-popup-link"
            onClick={() => onSave(descriptionSentences)}
          >
            Clear changes & exit
          </button>
          <button className="write-ai-popup-save" onClick={handleSave}>
            Save & Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default WriteAiPopup;