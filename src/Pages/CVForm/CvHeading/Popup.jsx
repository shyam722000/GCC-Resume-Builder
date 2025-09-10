import React from "react";
import "./Popup.css";
import contact from "../../../IMAGES/Form/contactpopum.png";


const PopupModal = ({ title, message, buttonText, onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-content">
        <img
          src={contact}
          alt="Popup Illustration"
          className="popup-image"
        />
        <h2>{title}</h2>
        <p>{message}</p>
        <button className="popup-button" onClick={onClose}>
          {buttonText}
        </button>
      </div>
    </div>
  );
};

export default PopupModal;
