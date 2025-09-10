import React from "react";

const Summary = ({
  profile,
  selectedColor,
  capitalizationMode,
  summaryClassName,
  className,
  subheadingSize = "14px", 
  descriptionSize = "12px",
  lineHeight,
}) => {
  return (
    <section className={`  ${className}`}>
      <div className={`leading-relaxed tracking-normal  ${summaryClassName}`}
       style={{ fontSize: descriptionSize, lineHeight: lineHeight || "1.5"   }}>
        <div
        style={{ fontSize: descriptionSize, lineHeight: lineHeight || "1.5"  }}
          dangerouslySetInnerHTML={{ __html: profile }}
          className="inherit font-inherit text-inherit leading-inherit tracking-inherit"
        />
      </div>
    </section>
  );
};

export default Summary;
