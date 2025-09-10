import React from "react";
import Header from "./Header/Header";
import Skills from "./Skills/Skills";
import Hobbies from "./Hobbies/Hobbies";
import Languages from "./Languages/Languages";
import "./SidebarTemplate.css";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";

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

const SidebarTemplate = ({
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
  iconStyle,
  capitalizationMode,
}) => (
  <aside
    className="sidebar-template"
    style={{
      "--sidebar-bg-color": selectedColor,
      "--sidebar-accent-color": selectedColor,
    }}
  >
    {profileImage && (
      <div className="profile-section">
        <img
          src={profileImage || "path/to/default/image.png"}
          alt="Profile"
          className="profile-img"
        />
      </div>
    )}
    <div className="contact-section">
      <h2 className={`text-2xl font-semibold mb-4 ${capitalizationMode}`}>
        Contact
      </h2>
      <Header
        phone={phone}
        email={email}
        location={location}
        website={website}
        capitalizationMode={capitalizationMode}
        linkedin={linkedin}
        iconStyle={iconStyle}
        className="flex flex-col"
        contactIndividualClassName=" flex items-center gap-2"
      />
    </div>

    <div className="skills-section">
    <h2 className={`text-2xl font-semibold mb-4 ${capitalizationMode}`}>
        Skills
      </h2>
      <Skills
        skills={convertSkillsToHTML(skills)}
        sectionClassName="mt-4"
        capitalizationMode={capitalizationMode}
        titleClassName="text-left text-lg font-bold"
        skillItemClassName="text-xs text-white leading-snug leading-relaxed"
        noSkillsTextClassName="text-gray-300 italic leading-relaxed"
      />
    </div>

    <div className="skills-section">
    <h2 className={`text-2xl font-semibold mb-4 ${capitalizationMode}`}>
        Languages
      </h2>
      <Languages
        capitalizationMode={capitalizationMode}
        languages={languages}
        sectionClassName="mt-4"
        titleClassName="text-left text-lg font-bold"
        languageItemClassName="text-xs text-white leading-snug "
        noLanguagesTextClassName="text-gray-300 italic"
      />
    </div>

    <div className="hobbies-section">
    <h2 className={`text-2xl font-semibold mb-4 ${capitalizationMode}`}>
        Hobbies
      </h2>
      <Hobbies
        hobbies={hobbies}
        capitalizationMode={capitalizationMode}
        sectionClassName="mt-4"
        titleClassName="text-left text-lg font-bold"
        hobbyItemClassName="text-xs text-white leading-snug space-y-2 pb-2"
        noHobbiesTextClassName="text-gray-300 italic"
      />
    </div>
  </aside>
);

export default SidebarTemplate;
