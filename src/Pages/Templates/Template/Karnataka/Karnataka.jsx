import React, { useContext, useRef, useEffect } from "react";
import { ResumeContext } from "../../../../context/ResumeContext";
import Header from "../../Template/Karnataka/KarnatakaHeader";
import Summary from "../../Sections/Summery/Summery";
import Experience from "../../Sections/Experience/Experience";
import Tamil_Education from "../../Template/Tamilnad/Tamil_Education";
import Languages from "../../Template/Karnataka/Ka_lang";
import Hobbies from "../../Template/Karnataka/Karnataka_Hobbies";
import Awards from "../../Template/Karnataka/KaAwards";
import KarnatakaSkills from "../../Template/Karnataka/KarnatakaSkills";
import Certifications from "../../Sections/Certifications/Certifications";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";
import Project from "../../Sections/project/Project";
import CustomSection from "../../Template/Karnataka/KarnatakCustom";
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

// Helper function to check if an array is empty or contains only empty strings/objects
const isArrayEmpty = (arr) => {
  if (!arr || !Array.isArray(arr) || arr.length === 0) return true;
  return arr.every((item) => {
    if (typeof item === "string") return item.trim() === "";
    if (typeof item === "object" && item !== null) {
      // For objects like projects, check relevant fields
      return (
        (!item.name || item.name.trim() === "") &&
        (!item.description || item.description.trim() === "")
      );
    }
    return true;
  });
};

const convertDraftToHTML = (description) => {
  try {
    if (!description || description === "null") return "";
    const contentState = convertFromRaw(JSON.parse(description));
    return stateToHTML(contentState);
  } catch (error) {
    console.error("Error converting Draft.js JSON:", error);
    return description;
  }
};

const convertCustomSectionDraftToHTML = (description) => {
  try {
    if (!description || description === "null") {
      return "<p>No description provided.</p>";
    }
    if (typeof description === "string" && !description.startsWith("{")) {
      return `<p>${description}</p>`;
    }
    const parsedDescription = JSON.parse(description);
    if (!parsedDescription.blocks) {
      console.error("Invalid Draft.js content structure:", parsedDescription);
      return "<p>No description provided.</p>";
    }
    const contentState = convertFromRaw(parsedDescription);
    return stateToHTML(contentState);
  } catch (error) {
    console.error("Error converting Custom Section Draft.js JSON:", error);
    return "<p>Error displaying description.</p>";
  }
};

const convertProjectDraftToHTML = (description) => {
  try {
    if (!description || description === "null")
      return "<p>No description provided.</p>";
    if (typeof description === "string" && !description.startsWith("{")) {
      console.warn("Description is plain text, returning as-is:", description);
      return `<p>${description}</p>`;
    }
    const parsedContent = JSON.parse(description);
    if (!parsedContent.blocks) {
      console.warn("Invalid Draft.js JSON (Missing blocks):", parsedContent);
      return "<p>Invalid description format.</p>";
    }
    const contentState = convertFromRaw(parsedContent);
    return stateToHTML(contentState);
  } catch (error) {
    console.error("Error converting project Draft.js JSON:", error);
    return "<p>Error loading project description.</p>";
  }
};

const convertSkillsToHTML = (skills) => {
  try {
    if (!skills || !skills.blocks || skills.blocks.length === 0) {
      console.warn("Skills data is empty or null.");
      return "<p>No skills added.</p>";
    }
    const contentState = convertFromRaw(skills);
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

const convertCertificationsDraftToHTML = (description) => {
  try {
    if (!description || description === "null" || !description.blocks) {
      return "<p>No certifications provided.</p>";
    }

    const contentState = convertFromRaw(description);
    const html = stateToHTML(contentState, {
      defaultBlockTag: "p",
      blockStyleFn: (block) => {
        return { attributes: { class: "description-block" } };
      },
    });

    const cleanedHtml = html.replace(/\n/g, "").replace(/\s+/g, " ").trim();

    return `<div class="description-wrapper">${cleanedHtml}</div>`;
  } catch (error) {
    console.error("Error converting Certifications Draft.js JSON:", error);
    return "<div class='description-wrapper'><p class='description-block text-gray-400'>Error rendering certifications.</p></div>";
  }
};

const KarnatakaTemplate = ({
  capitalizationMode,
  selectedFontSize,
  selectedDateFormat,
  iconStyle,
  skills,
  profileImage,
  selectedLineHeight,
}) => {
  const {
    resumeData,
    selectedColor,
    selectedFont,
    selectedSubheadingFontSize,
  } = useContext(ResumeContext);
  const resumeRef = useRef(null);

  const fontScale = selectedFontSize / 12;
  const subheadScale = selectedSubheadingFontSize / 14;

  const subheadingSize = `${14 * subheadScale}px`;
  const mainNameSize = `${32 * fontScale}px`;
  const headingSize = `${19.2 * fontScale}px`;
  const descriptionSize = `${12 * fontScale}px`;
  const positionSize = `${19.2 * fontScale}px`;

  const autoPaginateResume = () => {
    const resumeContainer = resumeRef.current;
    if (!resumeContainer) return;

    let currentPageHeight = 0;
    const maxPageHeight = 1000;
    const sections = resumeContainer.querySelectorAll(".resume-section");

    sections.forEach((section) => {
      currentPageHeight += section.clientHeight;
      if (currentPageHeight > maxPageHeight) {
        const pageBreak = document.createElement("div");
        pageBreak.className = "page-break";
        section.parentNode.insertBefore(pageBreak, section);
        currentPageHeight = section.clientHeight;
      }
    });
  };

  useEffect(() => {
    autoPaginateResume();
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
    <div
      id="resumeContainer"
      ref={resumeRef}
      className="KarnatakaduTemplate flex bg-white shadow-lg overflow-hidden w-full min-h-screen text-left"
      style={{
        "--primary-color": selectedColor,
        fontFamily: selectedFont,
      }}
    >
      <main
        className="p-6 w-full contentone"
        style={{ fontSize: `${selectedFontSize}px` }}
      >
        <Header
          iconStyle={iconStyle}
          firstName={resumeData.firstName}
          lastName={resumeData.lastName}
          jobTitle={resumeData.jobTitle}
          phone={resumeData.phone}
          email={resumeData.email}
          location={`${resumeData.city}, ${resumeData.country}`}
          linkedin={resumeData.linkedin}
          website={resumeData.website}
          selectedColor={selectedColor}
          className="flex flex-col text-left"
          contactIndividualClassName="flex space-x-6 gap-1 mr-2 items-center text-[#515658]"
          contactClassName="flex flex-wrap items-center justify-center gap-1 mb-0 max-w-[700px] mx-auto break-words text-center"
          capitalizationMode="text-[#111111] font-[600] text-[2rem] text-center"
          jobTitleClassName="text-[#111111] font-normal text-[1.2rem] text-center"
          subheadingSize={subheadingSize}
          descriptionSize={descriptionSize}
          lineHeight={selectedLineHeight}
        />

        {resumeData.profile &&
          resumeData.profile.replace(/<[^>]*>/g, "").trim().length > 0 && (
            <div className="resume-section">
              <h2
                className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
                style={{ color: selectedColor, fontSize: headingSize }}
              >
                Summary
              </h2>
              <Summary
                profile={resumeData.profile.replace(/style="[^"]*"/g, "")}
                selectedColor={selectedColor}
                capitalizationMode={capitalizationMode}
                summaryClassName="text-[#394244] text-[12px] leading-relaxed tracking-normal text-left"
                subheadingSize={subheadingSize}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.workExperience &&
          !isArrayEmpty(resumeData.workExperience) && (
            <div className="resume-section">
              <h2
                className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
                style={{ color: selectedColor, fontSize: headingSize }}
              >
                Experience
              </h2>
              <Experience
                workExperience={resumeData.workExperience.map((job) => ({
                  ...job,
                  description: convertDraftToHTML(job.description),
                }))}
                selectedColor={selectedColor}
                selectedDateFormat={resumeData.selectedDateFormat}
                className="text-left"
                descriptionClassName="text-[#394244] text-left leading-relaxed ml-0.5"
                capitalizationMode={capitalizationMode}
                experienceContainerClassName="flex justify-between flex-wrap mb-2 text-left"
                positionCompanyContainerClassName="flex flex-col space-y-1"
                companyClassName="text-[#181818] font-[500]"
                positionClassName="text-[#181818] font-[500]"
                dateplaceContainerClassName="flex flex-col space-y-1 text-right"
                dateClassName="text-[#394244]"
                locationClassName="text-[#394244]"
                subheadingSize={subheadingSize}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.education && resumeData.education.length > 0 && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Education
            </h2>
            <Tamil_Education
              education={resumeData.education}
              selectedColor={selectedColor}
              sectionClassName="text-left flex flex-col gap-4"
              entryWrapperClassName="education-entry"
              dateClassName="text-[#394244]"
              instituteClassName="text-[#394244] font-[500]"
              qualificationClassName="text-[#394244] font-normal"
              EDulocationClassName="text-[#394244] text-right"
              honoursClassName="text-[#394244] mt-1"
              containerClassName="grid grid-cols-[1fr_auto]"
              capitalizationMode={capitalizationMode}
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}

        {resumeData.awards && !isDraftContentEmpty(resumeData.awards) && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Key Achievements
            </h2>
            <Awards
              awards={convertAwardsToHTML(resumeData.awards)}
              selectedColor={selectedColor}
              sectionClassName="text-left pb-2 mb-2 w-full pl-3"
              awardItemClassName="text-[#394244] awards-container"
              noAwardsTextClassName="italic"
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}

        {resumeData.certifications &&
          !isDraftContentEmpty(resumeData.certifications) && (
            <div className="resume-section">
              <h2
                className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
                style={{ color: selectedColor, fontSize: headingSize }}
              >
                Certifications
              </h2>
              <Certifications
                certifications={convertCertificationsDraftToHTML(
                  resumeData.certifications
                )}
                selectedColor={selectedColor}
                sectionClassName="text-left"
                listClassName="list-disc space-y-1"
                certificationItemClassName="text-[#394244] leading-relaxed pl-0.5"
                noCertificationsTextClassName="text-gray-400 italic"
                capitalizationMode={capitalizationMode}
                subheadingSize={subheadingSize}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.projects && !isDraftContentEmpty(resumeData.projects) && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Projects
            </h2>
            <Project
              projects={resumeData.projects.map((project) => ({
                ...project,
                description: project.description
                  ? convertProjectDraftToHTML(project.description)
                  : "<p>No description available.</p>",
              }))}
              sectionClassName="space-y-3"
              titleClassName="text-left text-lg font-bold text-[#01b7c5]"
              entryWrapperClassName=""
              containerClassName=""
              selectedColor={selectedColor}
              descriptionClassName="text-[#394244] leading-relaxed pl-0.5 pt-1"
              nameClassName="text-[#181818] font-[500]"
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}

        {resumeData.skills && !isDraftContentEmpty(resumeData.skills) && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Skills
            </h2>
            <KarnatakaSkills
              skills={convertSkillsToHTML(resumeData.skills)
                .replace(/<\/?p>/g, "")
                .replace(/<\/li>/g, "   •   ")
                .replace(/<\/?ul>|<\/?ol>|<li>/g, "")
                .replace(/   •   $/, "")
                .trim()}
              selectedColor={selectedColor}
              sectionClassName=""
              skillItemClassName="text-[#394244] font-[400]"
              noSkillsTextClassName="italic"
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}

        {resumeData.customSections &&
          resumeData.customSections.length > 0 &&
          resumeData.customSections.some(
            (section) =>
              section.title?.trim() ||
              (section.description &&
                !isDraftContentEmpty(JSON.parse(section.description)))
          ) && (
            <div className="resume-section">
              {resumeData.customSections.map(
                (section, index) =>
                  (section.title?.trim() ||
                    (section.description &&
                      !isDraftContentEmpty(
                        JSON.parse(section.description)
                      ))) && (
                    <div key={index}>
                      <h2
                        className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
                        style={{ color: selectedColor, fontSize: headingSize }}
                      >
                        {section.title || "Untitled Section"}
                      </h2>
                      <CustomSection
                        sections={[
                          {
                            ...section,
                            description: section.description
                              ? convertCustomSectionDraftToHTML(
                                  section.description
                                )
                              : "<p>No description available.</p>",
                          },
                        ]}
                        sectionClassName="space-y-3"
                        titleClassName="text-left font-bold text-[#01b7c5]"
                        entryWrapperClassName=""
                        containerClassName=""
                        selectedColor={selectedColor}
                        descriptionClassName="text-[#394244] leading-relaxed pl-0.5 pt-1"
                        nameClassName="text-[#424b4e] font-[600]"
                        subheadingSize={subheadingSize}
                        descriptionSize={descriptionSize}
                        lineHeight={selectedLineHeight}
                      />
                    </div>
                  )
              )}
            </div>
          )}

        {resumeData.languages && resumeData.languages.length > 0 && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Languages
            </h2>
            <Languages
              languages={resumeData.languages}
              sectionClassName=""
              languageAlign="grid grid-cols-3 gap-x-12 "
              titleClassName="text-left text-lg font-bold text-[#394244]  "
              languageItemClassName="text-[#394244]  rounded px-2 py-1"
              proficiencyDotActiveClassName="!bg-black-500 text-[12px]"
              proficiencyDotInactiveClassName="bg-gray-300 text-[12px]"
              noLanguagesTextClassName="text-gray-300 italic text-[12px]"
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}

        {resumeData.hobbies && !isArrayEmpty(resumeData.hobbies) && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
            >
              Hobbies
            </h2>
            <Hobbies
              hobbies={resumeData.hobbies}
              capitalizationMode={capitalizationMode}
              sectionClassName=""
              titleClassName="text-left font-bold"
              hobbyItemClassName="leading-snug space-y-2 pb-1 text-[#394244]"
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}

        {hasPersonalDetails && (
          <div className="resume-section">
            <h2
              className={`text-[1.2rem] font-[500] text-center mb-4 text-[#111111] border-b-2 border-[#515658] ${capitalizationMode}`}
              style={{ color: selectedColor, fontSize: headingSize }}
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
              sectionClassName="flex flex-wrap gap-3 w-full"
              entryClassName="flex items-center gap-1 plx-2  rounded w-[32%] min-w-[150px]"
              labelClassName="text-[#394244] font-[500] text-[12px]"
              valueClassName="text-[#394244] text-[12px]"
              capitalizationMode={capitalizationMode}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default KarnatakaTemplate;
