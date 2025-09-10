// src/components/Sections/PersonalDetails/PersonalDetailsSection.js
import React from "react";

const PersonalDetailsSection = ({
  dateOfBirth,
  nationality,
  maritalStatus,
  visaStatus,
  gender,
  religion,
  passport,
  other,
  selectedColor,
  sectionClassName = "",
  entryClassName = "",
  labelClassName = "",
  valueClassName = "",
  capitalizationMode = "",
  descriptionSize = "12px",
  lineHeight = "1.5",
}) => {
  // Filter out empty fields to only display those with values
  const personalDetails = [
    { label: "Date of Birth/Age", value: dateOfBirth },
    { label: "Nationality", value: nationality },
    { label: "Marital Status", value: maritalStatus },
    { label: "Visa Status", value: visaStatus },
    { label: "Gender", value: gender },
    { label: "Religion", value: religion },
    { label: "Passport", value: passport },
    { label: "Other", value: other },
  ].filter((detail) => detail.value); // Only include fields with a value

  if (personalDetails.length === 0) {
    return null; // Don't render the section if there are no details to display
  }

  return (
    <div className={`personal-details-section ${sectionClassName}`}>
      {personalDetails.map((detail, index) => (
        <div key={index} className={`personal-details-entry ${entryClassName}`}>
          <div className={`personal-details-label ${labelClassName}`}
           style={{
            fontSize: descriptionSize,
            lineHeight: lineHeight,
          }}>
            {detail.label}:
          </div>
          <div
            className={`personal-details-value ${valueClassName}`}
            style={{
              fontSize: descriptionSize,
              lineHeight: lineHeight,
            }}
          >
            {detail.value}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PersonalDetailsSection;