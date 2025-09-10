import React from "react";
import "../../Sections/dangerously.css";

const Skills = ({
  skills = "",
  sectionClassName = "",
  capitalizationMode,
  selectedColor,
  skillItemClassName = "",
  noSkillsTextClassName = "",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  const formattedSkills = typeof skills === "string" ? skills.trim() : "";

  return (
    <section className={` rounded-lg ${sectionClassName}`}>
      {formattedSkills ? (
        <div
          style={{
            fontSize: descriptionSize,
            "--description-line-height": lineHeight || "1.5",
          }}
          className={`break-words  ${skillItemClassName} experience-description `}
          dangerouslySetInnerHTML={{ __html: formattedSkills }}
        />
      ) : (
        <p className={`text-sm  ${noSkillsTextClassName}`}>
        </p>
      )}
    </section>
  );
};

export default Skills;
