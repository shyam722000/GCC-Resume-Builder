import React from "react";

const Education = ({
  education = [],
  selectedColor,
  sectionClassName = "",
  capitalizationMode,
  titleClassName = "",
  entryWrapperClassName = "",
  dateClassName = "",
  instituteClassName = "",
  qualificationClassName = "",
  EDulocationClassName = " ",
  containerClassName = "",
  honoursClassName = "",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  if (!education || education.length === 0) {
    return (
      <p className="text-gray-500 italic">No education details added yet.</p>
    );
  }

  return (
    <section className={` ${sectionClassName}`}>
      {education.map((edu, index) => (
        <div key={index} className={entryWrapperClassName}>
          <div className={containerClassName}>
            <div
              style={{
                lineHeight: lineHeight || "1.5",
              }}
            >
              <p
                className={qualificationClassName}
                style={{ fontSize: subheadingSize }}
              >
                {edu.qualification} in {edu.fieldOfStudy}
              </p>
              <p
                className={instituteClassName}
                style={{ color: selectedColor, fontSize: descriptionSize }}
              >
                {edu.institute}
              </p>
            </div>
            <div
              className={dateClassName}
              style={{
                lineHeight: lineHeight || "1.5",
              }}
            >
              <p
                className={EDulocationClassName}
                style={{ fontSize: descriptionSize }}
              >
                {edu.startMonth} {edu.startYear} - {edu.endMonth} {edu.endYear}
              </p>
              <p
                className={EDulocationClassName}
                style={{ fontSize: descriptionSize }}
              >
                {edu.cityCountry}
              </p>
            </div>
          </div>
          {edu.honours && (
            <p
              className={honoursClassName}
              style={{ fontSize: descriptionSize }}
            >
              - Honours: {edu.honours}
            </p>
          )}
        </div>
      ))}
    </section>
  );
};

export default Education;
