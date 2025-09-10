import React from "react";
import "../../Sections/dangerously.css";

const Certifications = ({
  certifications = "",
  sectionClassName = "",
  capitalizationMode = "",
  selectedColor = "",
  certificationItemClassName = "",
  noCertificationsTextClassName = "",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  const formattedCertifications =
    typeof certifications === "string" ? certifications.trim() : "";

  return (
    <section className={`rounded-lg ${sectionClassName}`}>
      {formattedCertifications ? (
        <div
          style={{
            fontSize: descriptionSize,
            "--description-line-height": lineHeight || "1.5",
          }}
          className={`break-words ${certificationItemClassName} experience-description`}
          dangerouslySetInnerHTML={{ __html: formattedCertifications }}
        />
      ) : (
        <p className={`text-sm ${noCertificationsTextClassName}`}>
          No certifications added yet.
        </p>
      )}
    </section>
  );
};

export default Certifications;
