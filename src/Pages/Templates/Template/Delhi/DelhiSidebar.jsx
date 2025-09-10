import React, { useState, useEffect, useContext } from "react";
import { ResumeContext } from "../../../../context/ResumeContext";
import Awards from "../../Sections/Awards/Awards";
import Header from "../../Sections/Header/Header";
import Skills from "../../Template/Delhi/DelhiSkill";
import Hobbies from "../../Sections/Hobbies/Hobbies";
import Languages from "../../Sections/Languages/Languages";
import "./DelhiSidebar.css";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";
import "@fortawesome/fontawesome-free/css/all.min.css";
import PersonalDetailsSection from "../../Sections/PersonalDetails/PersonalDetails";
import { useMemo } from "react";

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
    return stateToHTML(contentState);
  } catch (error) {
    console.error("Error converting Skills Draft.js JSON:", error);
    return "<p>No skills available.</p>";
  }
};

const convertAwardsToHTML = (awards) => {
  try {
    if (!awards || !awards.blocks || awards.blocks.length === 0) {
      console.warn("Awards data is empty or null.");
      return "";
    }
    const contentState = convertFromRaw(awards);
    return stateToHTML(contentState);
  } catch (error) {
    console.error("Error converting Awards Draft.js JSON:", error);
    return "";
  }
};

const DelhiSidebar = ({
  phone,
  profileImage,
  email,
  city,
  country,
  location,
  skills,
  selectedColor,
  website,
  linkedin,
  hobbies,
  languages,
  iconStyle,
  capitalizationMode,
  headingSize,
  subheadingSize,
  descriptionSize,
  lineHeight,
  awards,
}) => {
  const { resumeData, updateProfileImage } = useContext(ResumeContext);
  const [imageSrc, setImageSrc] = useState(resumeData.profileImg);

  useEffect(() => {
    if (!profileImage || profileImage.startsWith("data:")) return;

    const convertImageToBase64 = async (imageUrl) => {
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

    convertImageToBase64(profileImage);
  }, [profileImage, updateProfileImage]);

  const getContrastColor = (hexColor) => {
    if (!hexColor) return "#134f43";
    const rgb = parseInt(hexColor.substring(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? "#134f43" : "#ffffff";
  };

  const hasContactDetails = useMemo(() => {
    const { phone, email, city, country, linkedin, website } = resumeData || {};
    return (
      phone?.trim() ||
      email?.trim() ||
      city?.trim() ||
      country?.trim() ||
      linkedin?.trim() ||
      (Array.isArray(website) ? website.length > 0 : website?.trim())
    );
  }, [resumeData]);
  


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
      className="delhi_sidebar-template"
      style={{
        "--sidebar-accent-color": selectedColor,
      }}
    >
      {imageSrc && (
        <div className="delhi_profile-section">
          <div className="profile-bg-shape">
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              className="profile-svg"
            >
              <path
                fill={selectedColor || "#c0e5d3"}
                d="M46.7,-36.5C50,-33,35.1,-14.2,30.8,7.9C26.5,30,32.7,55.5,25.1,63.5C17.5,71.5,-3.9,62.1,-17.3,50.2C-30.8,38.3,-36.2,23.9,-38.3,10C-40.5,-3.9,-39.5,-17.3,-32.6,-21.6C-25.6,-25.9,-12.8,-21.1,4.4,-24.6C21.6,-28.2,43.3,-40,46.7,-36.5Z"
                transform="translate(100 100)"
              />
            </svg>
          </div>
          <div
            className="profile-circle1"
            style={{
              backgroundColor: selectedColor || "#60c18c",
              opacity: 0.8,
            }}
          ></div>
          <div className="profile-bg-shape-2">
            <svg
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg"
              className="profile-svg2"
            >
              <path
                fill={selectedColor || "#c0e5d3"}
                d="M42.9,-41.6C52.8,-33,56.1,-16.5,59.6,3.5C63.1,23.5,66.8,47,56.9,62.5C47,78.1,23.5,85.8,7.3,78.5C-8.8,71.1,-17.6,48.8,-29,33.2C-40.4,17.6,-54.3,8.8,-52.6,1.7C-50.9,-5.5,-33.6,-10.9,-22.3,-19.6C-10.9,-28.2,-5.5,-40,5.5,-45.6C16.5,-51.1,33,-50.3,42.9,-41.6Z"
                transform="translate(100 100) rotate(48)"
              />
            </svg>
          </div>
          <img src={imageSrc} alt="Profile" className="delhi_profile-img" />
          <div
            className="profile-circle"
            style={{
              backgroundColor: selectedColor || "#60c18c",
              opacity: 0.8,
            }}
          ></div>
        </div>
      )}

      {hasContactDetails && (
        <div className="resume-section">
          <div className="flex items-center space-x-2 mb-4">
            <div
              className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
              style={{
                backgroundColor: selectedColor,
                color: getContrastColor(selectedColor),
              }}
            >
              <i className="fas fa-envelope text-lg"></i>
            </div>
            <h2
              className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Contact
            </h2>
          </div>
          <Header
            iconStyle={iconStyle}
            phone={resumeData.phone}
            email={resumeData.email}
            location={`${resumeData.city}, ${resumeData.country}`}
            linkedin={resumeData.linkedin}
            website={resumeData.website}
            selectedColor={selectedColor}
            iconClassName="w-4 h-4 min-w-[16px] min-h-[16px] text-[#0f4f45]"
            className="flex flex-col text-left"
            contactIndividualClassName="flex items-center gap-2 text-[#515658] text-[12px] text-left"
            contactClassName="flex flex-col items-start gap-1 mb-0 break-words text-left"
            capitalizationMode="text-[#111111] font-[600] text-[2rem] text-left"
            jobTitleClassName="text-[#515658] font-normal text-[1.2rem] text-left"
            contactHeaderClassName="flex items-center gap-2 text-[#054C30] font-bold text-[14px] uppercase"
            contactIconContainerClassName="w-6 h-6 flex items-center justify-center bg-[#D5F1E1] rounded-full"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}

      {awards && !isDraftContentEmpty(awards) && (
        <div className="resume-section">
          <div className="flex items-center space-x-2 mb-4">
            <div
              className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
              style={{
                backgroundColor: selectedColor,
                color: getContrastColor(selectedColor),
              }}
            >
              <i className="fas fa-trophy text-lg"></i>
            </div>
            <h2
              className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Key Achievements
            </h2>
          </div>
          <Awards
            awards={convertAwardsToHTML(awards)}
            selectedColor={selectedColor}
            sectionClassName="text-left"
            awardItemClassName="text-[#515658] text-[12px] text-left experience-description pl-1"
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
          <div className="flex items-center space-x-2 mb-4">
            <div
              className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
              style={{
                backgroundColor: selectedColor,
                color: getContrastColor(selectedColor),
              }}
            >
              <i className="fas fa-lightbulb text-lg"></i>
            </div>
            <h2
              className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Skills
            </h2>
          </div>
          <Skills
            skills={convertSkillsToHTML(skills)}
            selectedColor={selectedColor}
            sectionClassName=""
            capitalizationMode={capitalizationMode}
            titleClassName="text-left text-lg font-bold"
            skillItemClassName="space-y-4 leading-relaxed text-[#515658] text-[12px]  pl-1"
            noSkillsTextClassName="text-gray-300 italic leading-relaxed text-[12px]"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}

      {languages && !isArrayEmpty(languages) && (
        <div className="resume-section">
          <div className="flex items-center space-x-2 mb-4">
            <div
              className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
              style={{
                backgroundColor: selectedColor,
                color: getContrastColor(selectedColor),
              }}
            >
              <i className="fas fa-language text-lg"></i>
            </div>
            <h2
              className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Languages
            </h2>
          </div>
          <Languages
            capitalizationMode={capitalizationMode}
            languages={languages}
            sectionClassName="pl-1"
            titleClassName="text-left text-lg font-bold"
            languageItemClassName="text-[12px] leading-snug space-y-2 pb-1 text-[#515658] "
            noLanguagesTextClassName="text-gray-300 italic text-[12px]"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}

      {hobbies && !isArrayEmpty(hobbies) && (
        <div className="resume-section">
          <div className="flex items-center space-x-2 mb-4">
            <div
              className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
              style={{
                backgroundColor: selectedColor,
                color: getContrastColor(selectedColor),
              }}
            >
              <i className="fas fa-paint-brush text-lg"></i>
            </div>
            <h2
              className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Hobbies
            </h2>
          </div>
          <Hobbies
            hobbies={hobbies}
            capitalizationMode={capitalizationMode}
            sectionClassName="pl-1"
            titleClassName="text-left text-lg font-bold"
            hobbyItemClassName="leading-snug space-y-2 text-[#515658] text-[12px] pl-1"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}
      {hasPersonalDetails && (
        <div className="resume-section">
          <div className="flex items-center space-x-2 mb-4">
            <div
              className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
              style={{
                backgroundColor: selectedColor,
                color: getContrastColor(selectedColor),
              }}
            >
              <i className="fas fa-paint-brush text-lg"></i>
            </div>
            <h2
              className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Personal Details
            </h2>
          </div>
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
            // entryClassName="flex space-x-1 mb-1"
            entryClassName="flex items-center gap-1 mb-1 before:content-['•'] before:text-[#515658] before:text-sm before:mr-1 before:mt-[2px]"

            labelClassName="text-[#515658] font-[500] text-[12px]"
            valueClassName="text-[#515658] text-[12px]"
            capitalizationMode={capitalizationMode}
            descriptionSize={descriptionSize}
            lineHeight={lineHeight}
          />
        </div>
      )}
    </aside>
  );
};

export default DelhiSidebar;
