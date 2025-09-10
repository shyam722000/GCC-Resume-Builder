import React from "react";

const proficiencyLevels = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Fluent: 4,
  Native: 5,
};
const Languages = ({
  languages = [],
  sectionClassName = "",
  titleClassName = "",
  languageItemClassName = "",
  proficiencyDotActiveClassName = "",
  proficiencyDotInactiveClassName = "",
  noLanguagesTextClassName = "",
  languageAlign = "",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  const filteredLanguages = languages.filter(
    (lang) => lang.language.trim() !== "" && lang.proficiency.trim() !== ""
  );

  if (filteredLanguages.length === 0)
    return <p className={noLanguagesTextClassName}>No languages added</p>;

  return (
    <section className={sectionClassName}>
      <div
        className={` ${languageAlign}`}
        // style={{ lineHeight: lineHeight || "1.5" }}
      >
        {/* className="grid grid-cols-2 gap-1" */}
        {filteredLanguages.map((lang, index) => {
          const formattedProficiency =
            lang.proficiency.trim().charAt(0).toUpperCase() +
            lang.proficiency.slice(1).toLowerCase();
          const level = proficiencyLevels[formattedProficiency] || 1;

          return (
            <div
            key={index}
            className={`${languageItemClassName} p-2 flex justify-between items-center`}
            style={{ lineHeight: lineHeight || "1.5" }}
          >
            {/* Left: Language */}
            <span style={{ fontSize: descriptionSize }}>{lang.language}</span>
          
            {/* Right: Proficiency + Dots */}
            <div className="flex items-center gap-2">
              <div style={{ fontSize: descriptionSize }}>{formattedProficiency}</div>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    style={{ fontSize: descriptionSize }}
                    className={`w-2.5 h-2.5 rounded-full ${
                      i < level
                        ? `${proficiencyDotActiveClassName} !bg-[#2f2c2c]`
                        : `${proficiencyDotInactiveClassName} !bg-[#aeacac]`
                    }`}
                  ></span>
                ))}
              </div>
            </div>
          </div>
          
          );
        })}
      </div>
    </section>
  );
};

export default Languages;
