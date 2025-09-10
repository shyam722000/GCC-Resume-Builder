import React from "react";

const Education = ({
  education = [],
  selectedColor,
  sectionClassName = "",
   capitalizationMode,
  titleClassName = "text-2xl font-semibold mb-4",
  entryWrapperClassName = "mb-6", 
  dateClassName = "text-xs text-gray-500 font-medium",
  instituteClassName = "text-lg font-semibold leading-tight",
  qualificationClassName = "",
  locationClassName = "text-xs  text-gray-500",
  honoursClassName = "text-gray-500 italic",
  containerClassName = "grid grid-cols-[1fr_auto] gap-4", 
}) => {
  if (!education || education.length === 0) {
    return <p className="text-gray-500 italic">No education details added yet.</p>;
  }

  return (
    <section className={`mb-8 ${sectionClassName}`}>
   
      {education.map((edu, index) => (
        <div key={index} className={entryWrapperClassName}>
          <p className={dateClassName}>
            {edu.startMonth} {edu.startYear} - {edu.endMonth} {edu.endYear}
          </p>

          <div className={containerClassName}>
            <p className={instituteClassName} style={{ color: selectedColor }}>
              {edu.institute}
            </p>
            <p className={locationClassName}>{edu.cityCountry}</p>
          </div>

          <p className={qualificationClassName}>{edu.qualification} in {edu.fieldOfStudy}</p>

          {edu.honours && (
            <p className={honoursClassName}>🎖️ Honours: {edu.honours}</p>
          )}
        </div>
      ))}
    </section>
  );
};

export default Education;
