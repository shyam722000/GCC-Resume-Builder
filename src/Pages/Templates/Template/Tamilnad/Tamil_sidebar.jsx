import React, { useState, useEffect } from "react";
import Awards from "../../Sections/Awards/Awards";
import Header from "../../Sections/Header/Header";
import Skills from "../../Template/Delhi/DelhiSkill";
import Hobbies from "../../Sections/Hobbies/Hobbies";
// import Languages from "../../Sections/Languages/Languages";
import Languages from "../../Template/Dubai/DubaiLanguage";

import "./Tamil_sidebar.css";
import PersonalDetailsSection from "../../Sections/PersonalDetails/PersonalDetails";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";
import { useContext } from "react";
import { ResumeContext } from "../../../../context/ResumeContext";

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
  return arr.every(
    (item) => !item || typeof item !== "string" || item.trim() === ""
  );
};

const convertImageToBase64 = async (imageUrl) => {
  if (!imageUrl) return null;
  try {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = () => resolve(reader.result);
    });
  } catch (error) {
    console.error("Error converting image to Base64:", error);
    return null;
  }
};

const convertSkillsToHTML = (skills) => {
  try {
    if (!skills || !skills.blocks || skills.blocks.length === 0) return "";
    const contentState = convertFromRaw(skills);
    return stateToHTML(contentState);
  } catch (error) {
    console.error("Error converting Skills Draft.js content:", error);
    return "";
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

const Tamil_sidebar = ({
  phone,
  profileImage,
  email,
  location,
  skills,
  selectedColor,
  website,
  linkedin,
  hobbies,
  languages,
  awards,
  iconStyle,
  capitalizationMode,
  lineHeight,
  headingSize,
  subheadingSize,
  descriptionSize,
}) => {
  const { resumeData, updateProfileImage } = useContext(ResumeContext);
  const [imageSrc, setImageSrc] = useState(resumeData.profileImg);
  useEffect(() => {
    if (!profileImage || profileImage.startsWith("data:")) return;

    const convertImage = async (imageUrl) => {
      try {
        const response = await fetch(imageUrl, { mode: "cors" });
        if (!response.ok) throw new Error("Failed to fetch image");
        const blob = await response.blob();
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
          const base64String = reader.result;
          setImageSrc(base64String);
          updateProfileImage(base64String);
        };
      } catch (error) {
        console.error("Error converting image to Base64:", error);
        setImageSrc(null);
      }
    };

    convertImage(profileImage);
  }, [profileImage, updateProfileImage]);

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
      className="tamil_sidebar-template"
      style={{
        "--sidebar-bg-color": selectedColor,
        "--sidebar-accent-color": selectedColor,
      }}
    >
      {imageSrc && (
        <div className="tamil_profile-section">
          <img src={imageSrc} alt="" className="tamil_profile-img" />
        </div>
      )}

      {awards && !isDraftContentEmpty(awards) && (
        <div className="resume-section">
          <h2
            style={{ fontSize: headingSize }}
            className={`text-[1.2rem] text-[#F9F6EE] font-normal mb-4 mt-2 border-b-2 ${capitalizationMode}`}
          >
            Key Achievements
          </h2>
          <Awards
            awards={convertAwardsToHTML(awards)}
            selectedColor={selectedColor}
            sectionClassName="text-left"
            awardItemClassName="text-[#F9F6EE] text-left leading-relaxed experience-description pl-0.5"
            noAwardsTextClassName="text-gray-300 italic leading-relaxed "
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
            style={{ fontSize: headingSize }}
            className={`text-[1.2rem] text-[#F9F6EE] font-normal mb-4 border-b-2 ${capitalizationMode}`}
          >
            Skills
          </h2>
          <Skills
            skills={convertSkillsToHTML(skills)}
            selectedColor={selectedColor}
            sectionClassName="mt-4"
            capitalizationMode={capitalizationMode}
            titleClassName="text-left text-lg font-bold"
            skillItemClassName="space-y-3 leading-relaxed text-[#F9F6EE] pl-0.5"
            noSkillsTextClassName="text-gray-300 italic leading-relaxed"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}
      {resumeData.languages && resumeData.languages.length > 0 && (
        <div className="resume-section">
          <h2
            style={{ fontSize: headingSize }}
            className={`text-[1.2rem] text-[#F9F6EE] font-normal mb-4 border-b-2 ${capitalizationMode}`}
          >
            Languages
          </h2>
          <Languages
            languages={resumeData.languages}
            sectionClassName=""
            languageAlign="grid grid-cols-1 gap-1"
            languageItemClassName="text-[#F9F6EE] flex items-center items-left space-x-2 language-item"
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
            style={{ fontSize: headingSize }}
            className={`text-[1.2rem]  text-[#F9F6EE] font-normal mb-4 border-b-2 ${capitalizationMode}`}
          >
            Hobbies
          </h2>
          <Hobbies
            hobbies={hobbies}
            capitalizationMode={capitalizationMode}
            sectionClassName="pl-0.5"
            hobbyItemContainere=""
            hobbyItemClassName=" pb-1 text-[#F9F6EE]"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}

      {hasPersonalDetails && (
        <div className="resume-section">
          <h2
            style={{ fontSize: headingSize }}
            className={`text-[1.2rem] text-[#F9F6EE] font-normal mb-4 mt-2 border-b-2 ${capitalizationMode}`}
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
            labelClassName="text-[#F9F6EE] font-[500] text-[12px]"
            valueClassName="text-[#F9F6EE] text-[12px]"
            capitalizationMode={capitalizationMode}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}
    </aside>
  );
};

export default Tamil_sidebar;
