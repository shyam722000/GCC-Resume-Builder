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
  return (
    <section className={`rounded-lg ${sectionClassName}`}>
      {awards ? (
        <div
          style={{
            fontSize: descriptionSize,
            "--description-line-height": lineHeight || "1.5",
          }}
          className={`grid grid-cols-3 gap-4 break-words ${awardItemClassName}`}
          dangerouslySetInnerHTML={{ __html: awards }}
        />
      ) : (
        <p className={`text-sm ${noAwardsTextClassName}`}>
          No awards added yet.
        </p>
      )}
    </section>
  );
};

export default Awards;
