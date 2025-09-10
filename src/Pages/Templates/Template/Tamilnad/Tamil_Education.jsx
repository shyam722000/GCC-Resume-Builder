import React from "react";

const Tamil_Education = ({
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
            <div>
              <p
                className={qualificationClassName}
                style={{ fontSize: subheadingSize,
                  lineHeight: lineHeight || "1.5"
                 }}
              >
                {edu.qualification} in {edu.fieldOfStudy}
              </p>
              <p
                className={instituteClassName}
                style={{ fontSize: descriptionSize,
                  lineHeight: lineHeight || "1.5"
                 }}
              >
                {edu.institute}
              </p>
            </div>
            <div className={dateClassName}>
              <p
                className={EDulocationClassName}
                style={{ fontSize: descriptionSize,
                  lineHeight: lineHeight || "1.5"
                 }}
              >
                {edu.startMonth} {edu.startYear} - {edu.endMonth} {edu.endYear}
              </p>
              <p
                className={EDulocationClassName}
                style={{ fontSize: descriptionSize,lineHeight: lineHeight || "1.5", }}
              >
                {edu.cityCountry}
              </p>
            </div>
          </div>
          {edu.honours && (
            <p
              className={honoursClassName}
              style={{ fontSize: descriptionSize, lineHeight: lineHeight || "1.5",}}
            >
              - Honours: {edu.honours}
            </p>
          )}
        </div>
      ))}
    </section>
  );
};

export default Tamil_Education;
