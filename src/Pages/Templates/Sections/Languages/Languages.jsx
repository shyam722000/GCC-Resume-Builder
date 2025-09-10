import React from "react";

const Languages = ({
  languages = [],
  selectedColor,
  capitalizationMode,
  sectionClassName = "",
  titleClassName = "",
  languageItemClassName = "",
  noLanguagesTextClassName = "",
  subheadingSize = "14px", 
  descriptionSize = "12px",
  lineHeight,

}) => {
  const filteredLanguages = languages.filter(
    (lang) => lang.language.trim() !== "" && lang.proficiency.trim() !== ""
  );

  if (filteredLanguages.length === 0) return null;

  return (
    <section className={` ${sectionClassName}`}>
      
      <ul className="">
        
        {filteredLanguages.map((lang, index) => (
          <li key={index} className={`${languageItemClassName}`}
          style={{ fontSize: descriptionSize, lineHeight: lineHeight || "1.5" }}

          >
            <span>{lang.language}</span>
            <span>({lang.proficiency})</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Languages;
