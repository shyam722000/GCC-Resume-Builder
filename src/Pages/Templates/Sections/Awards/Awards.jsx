import React from "react";
import "../../Sections/dangerously.css";

const Awards = ({
  awards = "",
  sectionClassName = "",
  capitalizationMode,
  selectedColor,
  awardItemClassName = "",
  noAwardsTextClassName = "",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  const formattedAwards = typeof awards === "string" ? awards.trim() : "";

  return (
    <section className={`rounded-lg ${sectionClassName}`}>
      {formattedAwards ? (
        <div
          style={{
            fontSize: descriptionSize,
            "--description-line-height": lineHeight || "1.5",
          }}
          className={`break-words ${awardItemClassName} experience-description`}
          dangerouslySetInnerHTML={{ __html: formattedAwards }}
        />
      ) : (
        <p className={`text-sm ${noAwardsTextClassName}`}></p>
      )}
    </section>
  );
};

export default Awards;
