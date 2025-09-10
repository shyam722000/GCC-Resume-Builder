import React from "react";

const KarnatakaSkills = ({
  skills = "",
  sectionClassName = "",
  capitalizationMode,
  selectedColor,
  skillItemClassName = "",
  noSkillsTextClassName = "text-xs",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  const formattedSkills = typeof skills === "string" ? skills.trim() : "";

  return (
    <section className={`rounded-lg ${sectionClassName}`}>
      {formattedSkills ? (
        <div
        style={{ fontSize: descriptionSize,  lineHeight: lineHeight || "1.5" }}
          className={` ${skillItemClassName}`}
          dangerouslySetInnerHTML={{ __html: formattedSkills }}
        />
      ) : (
        <p className={`text-sm ${noSkillsTextClassName}`}>
          No skills added yet.
        </p>
      )}
    </section>
  );
};

export default KarnatakaSkills;