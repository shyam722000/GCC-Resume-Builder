import React, { useContext, useRef, useEffect } from "react";
import { ResumeContext } from "../../../../context/ResumeContext";
import DelhiSidebar from "../../Template/Delhi/DelhiSidebar";
import Header from "../../Template/Delhi/DelhiHeader";
import Summary from "../../Sections/Summery/Summery";
import Experience from "../../Sections/Experience/Experience";
import Tamil_Education from "../../Template/Tamilnad/Tamil_Education";
import Languages from "../../Sections/Languages/Languages";
import Hobbies from "../../Sections/Hobbies/Hobbies";
import Awards from "../../Sections/Awards/Awards";
import Certifications from "../../Sections/Certifications/Certifications";
import Project from "../../Sections/project/Project";
import CustomSection from "../../Template/Delhi/DelhiCustom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./Delhi.css";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";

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
      return (
        (!item.name || item.name.trim() === "") &&
        (!item.description || item.description.trim() === "")
      );
    }
    return true;
  });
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

const DelhiTemplate = ({
  capitalizationMode,
  selectedFontSize,
  selectedDateFormat,
  iconStyle,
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

  const getContrastColor = (hexColor) => {
    if (!hexColor) return "#134f43";
    const rgb = parseInt(hexColor.substring(1), 16);
    const r = (rgb >> 16) & 0xff;
    const g = (rgb >> 8) & 0xff;
    const b = (rgb >> 0) & 0xff;
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5 ? "#134f43" : "#ffffff";
  };

  return (
    <div
      id="resumeContainer"
      ref={resumeRef}
      className={`delhi-template flex bg-white shadow-lg pl-3 pr-3 overflow-hidden w-full min-h-screen text-left`}
      style={{
        "--primary-color": selectedColor,
        fontFamily: selectedFont,
      }}
    >
      <DelhiSidebar
        className="bg-gray-800 h-full min-h-screen"
        profileImage={resumeData.profileImg}
        phone={resumeData.phone}
        email={resumeData.email}
        location={`${resumeData.city}, ${resumeData.country}`}
        linkedin={resumeData.linkedin}
        website={resumeData.website}
        postalCode={resumeData.postalCode}
        skills={resumeData.skills}
        selectedColor={selectedColor}
        hobbies={resumeData.hobbies}
        languages={resumeData.languages}
        iconStyle={iconStyle}
        capitalizationMode={capitalizationMode}
        awards={resumeData.awards}
        headingSize={headingSize}
        subheadingSize={subheadingSize}
        descriptionSize={descriptionSize}
        lineHeight={selectedLineHeight}
      />

      <main
        className={`content w-2/3 p-6`}
        style={{ fontSize: `${selectedFontSize}px` }}
      >
        <Header
          firstName={resumeData.firstName}
          lastName={resumeData.lastName}
          jobTitle={resumeData.jobTitle}
          selectedColor={selectedColor}
          className="flex flex-col text-left mb-4"
          contactIndividualClassName="flex space-x-2 gap-1 items-center text-[#394345] text-[12px]"
          contactClassName="flex flex-wrap items-center text-[12px] gap-2 mt-2 mb-0 w-full"
          capitalizationMode="text-[#394244] font-[600] text-[2rem]"
          jobTitleContainerClassName="bg-[#a8d5ba] px-3 py-1 rounded-[10px] w-fit mt-1"
          jobTitleClassName="text-[#4299e1] font-normal text-[1.2rem]"
          jobTitleContainerStyle={{ backgroundColor: selectedColor }}
        />

        {resumeData.profile &&
          resumeData.profile.replace(/<[^>]*>/g, "").trim().length > 0 && (
            <div className="resume-section">
              <div className="flex items-center space-x-2 mb-4">
                <div
                  className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
                  style={{
                    backgroundColor: selectedColor,
                    color: getContrastColor(selectedColor),
                  }}
                >
                  <i className="fas fa-file-alt text-lg"></i>
                </div>
                <h2
                  className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
                  style={{ color: selectedColor, fontSize: headingSize }}
                >
                  Summary
                </h2>
              </div>
              <Summary
                profile={resumeData.profile.replace(/style="[^"]*"/g, "")}
                selectedColor={selectedColor}
                className=""
                capitalizationMode={capitalizationMode}
                summaryClassName="text-[#515658] text-[12px] leading-relaxed tracking-normal text-left"
                subheadingSize={subheadingSize}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.workExperience &&
          !isArrayEmpty(resumeData.workExperience) && (
            <div className="resume-section">
              <div className="flex items-center space-x-2 mb-4">
                <div
                  className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
                  style={{
                    backgroundColor: selectedColor,
                    color: getContrastColor(selectedColor),
                  }}
                >
                  <i className="fas fa-briefcase text-lg"></i>
                </div>
                <h2
                  className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
                  style={{ color: selectedColor, fontSize: headingSize }}
                >
                  Work Experience
                </h2>
              </div>
              <Experience
                workExperience={resumeData.workExperience.map((job) => ({
                  ...job,
                  description: convertDraftToHTML(job.description),
                }))}
                selectedColor={selectedColor}
                selectedDateFormat={resumeData.selectedDateFormat}
                className="text-left "
                descriptionClassName="text-[#515658] text-[12px] leading-relaxed pl-1"
                capitalizationMode={capitalizationMode}
                experienceContainerClassName="flex justify-between flex-wrap mb-2 text-left"
                positionCompanyContainerClassName="flex flex-col space-y-1"
                companyClassName="text-[#394244] font-[400]"
                positionClassName="text-[#424b4e] font-[600]"
                dateplaceContainerClassName="flex flex-col space-y-1 text-right"
                dateClassName="text-[#394244] text-[12px]"
                locationClassName="text-[#394244] text-[12px]"
                subheadingSize={subheadingSize}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.education && resumeData.education.length > 0 && (
          <div className="resume-section">
            <div className="flex items-center space-x-2 mb-4">
              <div
                className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
                style={{
                  backgroundColor: selectedColor,
                  color: getContrastColor(selectedColor),
                }}
              >
                <i className="fas fa-graduation-cap text-lg"></i>
              </div>
              <h2
                className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
                style={{ color: selectedColor, fontSize: headingSize }}
              >
                Education
              </h2>
            </div>
            <Tamil_Education
              education={resumeData.education}
              selectedColor={selectedColor}
              sectionClassName="text-left flex flex-col gap-4"
              titleClassName="text-2xl font-bold"
              entryWrapperClassName=""
              dateClassName="text-[#394244] text-[12px]"
              instituteClassName="text-[#394244] font-[500]"
              qualificationClassName="text-[#424b4e] font-[600] text-[12px]"
              EDulocationClassName="text-[#394244] text-right text-[12px]"
              honoursClassName="text-[#515658] mt-1 text-[12px]"
              containerClassName="grid grid-cols-[1fr_auto] gap-4"
              capitalizationMode={capitalizationMode}
              subheadingSize={subheadingSize}
              descriptionSize={descriptionSize}
              lineHeight={selectedLineHeight}
            />
          </div>
        )}

        {resumeData.certifications &&
          !isDraftContentEmpty(resumeData.certifications) && (
            <div className="resume-section">
              <div className="flex items-center space-x-2 mb-4">
                <div
                  className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
                  style={{
                    backgroundColor: selectedColor,
                    color: getContrastColor(selectedColor),
                  }}
                >
                  <i className="fas fa-medal text-lg"></i>
                </div>
                <h2
                  className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
                  style={{ color: selectedColor, fontSize: headingSize }}
                >
                  Certifications
                </h2>
              </div>
              <Certifications
                certifications={convertCertificationsDraftToHTML(
                  resumeData.certifications
                )}
                selectedColor={selectedColor}
                sectionClassName="text-left"
                listClassName="list-disc space-y-1"
                certificationItemClassName="text-[#515658] leading-relaxed text-[12px] pl-1"
                noCertificationsTextClassName="text-gray-400 italic text-[12px]"
                capitalizationMode={capitalizationMode}
                subheadingSize={subheadingSize}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.projects && !isDraftContentEmpty(resumeData.projects) && (
          <div className="resume-section">
            <div className="flex items-center space-x-2 mb-4">
              <div
                className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
                style={{
                  backgroundColor: selectedColor,
                  color: getContrastColor(selectedColor),
                }}
              >
                <i className="fas fa-folder-open text-lg"></i>
              </div>
              <h2
                className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
                style={{ color: selectedColor, fontSize: headingSize }}
              >
                Projects
              </h2>
            </div>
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
              descriptionClassName="text-[#515658] leading-relaxed pl-0.5 pt-1 text-[12px]"
              nameClassName="text-[#424b4e] font-[600]"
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
                      <div className="flex items-center space-x-2 mb-4">
                        <div
                          className="bg-[#a8d5ba] w-8 h-8 rounded-md flex items-center justify-center"
                          style={{
                            backgroundColor: selectedColor,
                            color: getContrastColor(selectedColor),
                          }}
                        >
                          <i className="fas fa-cogs text-lg"></i>
                        </div>
                        <h2
                          className={`text-[1.2rem] font-normal  text-[#134f43] ${capitalizationMode}`}
                          style={{
                            color: selectedColor,
                            fontSize: headingSize,
                          }}
                        >
                          {section.title || "Custom Section"}
                        </h2>
                      </div>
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
                        titleClassName="text-left text-lg font-bold text-[#01b7c5]"
                        entryWrapperClassName=""
                        containerClassName=""
                        selectedColor={selectedColor}
                        descriptionClassName="text-[#515658] leading-relaxed pl-1 pt-1 text-[12px]"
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
      </main>
    </div>
  );
};

export default DelhiTemplate;
