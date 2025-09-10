import React from "react";
import { useContext } from "react";
import { ResumeContext } from "../../../../context/ResumeContext";
import Awards from "../../Sections/Awards/Awards";
import Skills from "../../Sections/Skills/Skills";
import Hobbies from "../../Sections/Hobbies/Hobbies";
import Summary from "../../Sections/Summery/Summery";
import Certifications from "../../Sections/Certifications/Certifications";
import "./Dubai_Sidebar.css";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";
import Languages from "../../Template/Dubai/DubaiLang";
import PersonalDetailsSection from "../../Sections/PersonalDetails/PersonalDetails";


// Helper function to check if Draft.js content is empty
const isDraftContentEmpty = (draftContent) => {
  try {
    if (
      !draftContent ||
      !draftContent.blocks ||
      draftContent.blocks.length === 0
    ) {
      return true;
    }
    return draftContent.blocks.every((block) => !block.text.trim());
  } catch (error) {
    console.error("Error checking Draft.js content:", error);
    return true;
  }
};

const isArrayEmpty = (arr) => {
  if (!arr || !Array.isArray(arr) || arr.length === 0) return true;
  return arr.every((item) => typeof item === "string" && item.trim() === "");
};

const convertSkillsToHTML = (skills) => {
  try {
    if (!skills || skills === "null") return "<p>No skills added.</p>";
    const rawSkills = typeof skills === "string" ? JSON.parse(skills) : skills;
    const contentState = convertFromRaw(rawSkills);

    // Map each block to a div with a skill-block class
    const blocks = rawSkills.blocks
      .map((block, index) => {
        let text = block.text.trim();
        if (text) {
          return `<div class="skill-block" key="${index}">${text}</div>`;
        }
        return "";
      })
      .filter(Boolean)
      .join("");

    return blocks || "<p>No skills available.</p>";
  } catch (error) {
    console.error("Error converting Skills Draft.js JSON:", error);
    return "<p>No skills available.</p>";
  }
};

const convertAwardsToHTML = (awards) => {
  try {
    if (!awards || !awards.blocks || awards.blocks.length === 0) return "";
    const contentState = convertFromRaw(awards);
    return stateToHTML(contentState);
  } catch (error) {
    console.error("Error converting Awards Draft.js content:", error);
    return "";
  }
};

const Dubai_Sidebar = ({
  skills,
  selectedColor,
  hobbies,
  capitalizationMode,
  headingSize,
  subheadingSize,
  descriptionSize,
  lineHeight,
  awards,
}) => {
  const { resumeData } = useContext(ResumeContext);


  const hasPersonalDetails =
  resumeData.dateOfBirth?.trim() ||
  resumeData.nationality?.trim() ||
  resumeData.maritalStatus?.trim() ||
  resumeData.visaStatus?.trim() ||
  resumeData.gender?.trim() ||
  resumeData.religion?.trim() ||
  resumeData.passport?.trim() ||
  resumeData.other?.trim();

  return (
    <aside
      className="Dubai_sidebar-template"
      style={{
        "--sidebar-accent-color": selectedColor,
      }}
    >
      {resumeData.profile &&
        resumeData.profile.replace(/<[^>]*>/g, "").trim().length > 0 && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
              style={{ fontSize: headingSize }}
            >
              Summary
            </h2>
            <Summary
              profile={resumeData.profile.replace(/style="[^"]*"/g, "")}
              selectedColor={selectedColor}
              className=""
              capitalizationMode={capitalizationMode}
              summaryClassName="text-[#394244] text-[12px] leading-relaxed tracking-normal text-left"
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={lineHeight}
            />
          </div>
        )}

      {awards && !isDraftContentEmpty(awards) && (
        <div className="resume-section">
          <h2
            className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
            style={{ fontSize: headingSize }}
          >
            Key Achievements
          </h2>
          <Awards
            awards={convertAwardsToHTML(awards)}
            selectedColor={selectedColor}
            sectionClassName="text-left"
            awardItemClassName="text-[#394244] text-[12px] text-left leading-relaxed experience-description pl-0.5"
            noAwardsTextClassName="text-gray-300 italic text-[12px] leading-relaxed"
            capitalizationMode={capitalizationMode}
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}

      {skills && !isDraftContentEmpty(skills) && (
        <div className="resume-section">
          <h2
            className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
            style={{ fontSize: headingSize }}
          >
            Skills
          </h2>
          <Skills
            skills={convertSkillsToHTML(skills)}
            selectedColor={selectedColor}
            sectionClassName=""
            capitalizationMode={capitalizationMode}
            skillItemClassName="text-[#394244] flex flex-wrap gap-x-4 gap-y-1 leading-relaxed text-[12px]"
            noSkillsTextClassName="text-gray-300 italic text-[12px] leading-relaxed"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}

      {resumeData.languages && resumeData.languages.length > 0 && (
        <div className="resume-section">
          <h2
            className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
            style={{ fontSize: headingSize }}
          >
            Languages
          </h2>
          <Languages
            languages={resumeData.languages}
            sectionClassName=""
            languageAlign="grid grid-cols-1 gap-1"
            languageItemClassName="text-[#394244] flex items-center items-left space-x-2 language-item"
            proficiencyDotActiveClassName="!bg-white-500"
            proficiencyDotInactiveClassName="bg-white-300"
            noLanguagesTextClassName="text-gray-300 italic"
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}

      {hobbies && !isArrayEmpty(hobbies) && (
        <div className="resume-section">
          <h2
            className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
            style={{ fontSize: headingSize }}
          >
            Hobbies
          </h2>
          <Hobbies
            hobbies={hobbies}
            capitalizationMode={capitalizationMode}
            sectionClassName="pl-0.5"
            titleClassName="text-left text-lg font-bold "
            hobbyItemClassName="text-[#394244] text-[12px] space-y-3 leading-relaxed pb-1 pl-0.5"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}


{hasPersonalDetails && (
        <div className="resume-section">
          <h2
            className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
            style={{ fontSize: headingSize }}
          >
            Personal Details
          </h2>
          <PersonalDetailsSection
            dateOfBirth={resumeData.dateOfBirth}
            nationality={resumeData.nationality}
            maritalStatus={resumeData.maritalStatus}
            visaStatus={resumeData.visaStatus}
            gender={resumeData.gender}
            religion={resumeData.religion}
            passport={resumeData.passport}
            other={resumeData.other}
            selectedColor={selectedColor}
            sectionClassName="text-left"
            entryClassName="flex space-x-1 mb-1"
            labelClassName="text-[#394244] font-[500] text-[12px]"
            valueClassName="text-[#394244] text-[12px]"
            capitalizationMode={capitalizationMode}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}
    </aside>
  );
};

export default Dubai_Sidebar;
