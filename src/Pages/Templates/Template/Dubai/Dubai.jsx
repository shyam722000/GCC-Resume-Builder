import React, { useContext, useRef, useEffect, useState } from "react";
import { ResumeContext } from "../../../../context/ResumeContext";
import Dubai_Sidebar from "../../Template/Dubai/Dubai_Sidebar";
import Header from "../../Template/Dubai/Dubai_header";
import Summary from "../../Sections/Summery/Summery";
import Experience from "../../Template/Dubai/DubaiExp";
import Education from "../../Template/Dubai/DubaiEdu";
import Languages from "../../Template/Dubai/DubaiLanguage";
import Project from "../../Template/Dubai/Dubai_Proj";
import CustomSection from "../../Sections/Custom/CustomSection";
import "./Dubai.css";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";
import Certifications from "../../Sections/Certifications/Certifications";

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
  return arr.every((item) => {
    if (typeof item === "string") return item.trim() === "";
    if (typeof item === "object" && item !== null) {
      return (
        (!item.name || item.name.trim() === "") &&
        (!item.description || item.description.trim() === "") &&
        (!item.title || item.title.trim() === "")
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

const DubaiTemplate = ({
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
    updateProfileImage,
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

  return (
    <div
      id="resumeContainer"
      ref={resumeRef}
      className="Dubai-template bg-white shadow-lg p-12 pt-0 overflow-hidden w-full min-h-screen text-left"
      style={{
        "--primary-color": selectedColor,
        fontFamily: selectedFont,
      }}
    >
      <div className="flex justify-between pt-8 w-full">
        <div className="w-2/3">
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
            contactIndividualClassName="flex space-x-2 gap-1 pr-3 items-center text-[#515658] text-[12px]"
            contactClassName="flex flex-wrap items-center w-full mt-2"
            capitalizationMode="text-[#394244] font-[600] text-[2rem]"
            jobTitleClassName="text-[#4299e1] font-normal text-[1.2rem]"
            subheadingSize={subheadingSize}
            descriptionSize={descriptionSize}
            lineHeight={selectedLineHeight}
          />
        </div>
        {imageSrc && (
          <div className="Dubai_profile-section w-1/3">
            <img src={imageSrc} alt="Profile" className="Dubai_profile-img" />
          </div>
        )}
      </div>

      <div className="flex">
        <main className="w-2/3 contenttwo">
          {resumeData.workExperience &&
            !isArrayEmpty(resumeData.workExperience) && (
              <div className="resume-section">
                <h2
                  className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
                  style={{ fontSize: headingSize }}
                >
                  Work Experience
                </h2>
                <Experience
                  workExperience={resumeData.workExperience.map((job) => ({
                    ...job,
                    description: convertDraftToHTML(job.description),
                  }))}
                  selectedColor={selectedColor}
                  selectedDateFormat={resumeData.selectedDateFormat}
                  className="text-left"
                  descriptionClassName="text-[#394244] text-[12px] leading-relaxed pl-0.5"
                  capitalizationMode={capitalizationMode}
                  experienceContainerClassName="flex flex-col mb-4 text-left"
                  positionCompanyContainerClassName="flex flex-col"
                  companyClassName="text-[#01b7c5] font-normal"
                  positionDateContainerClassName="flex justify-between w-full"
                  positionClassName="text-[#394244] font-normal"
                  dateplaceContainerClassName="flex items-center justify-between mt-0.5 flex-row-reverse"
                  locationClassName="text-[#394244] text-[12px] text-left"
                  dateClassName="text-[#394244] text-[12px] text-right"
                  subheadingSize={subheadingSize}
                  descriptionSize={descriptionSize}
                  lineHeight={selectedLineHeight}
                />
              </div>
            )}

          {resumeData.education && resumeData.education.length > 0 && (
            <div className="resume-section">
              <h2
                className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
                style={{ fontSize: headingSize }}
              >
                Education
              </h2>
              <Education
                education={resumeData.education}
                selectedColor={selectedColor}
                sectionClassName="text-left space-y-4"
                entryWrapperClassName="flex flex-col"
                containerClassName="flex flex-col"
                instituteClassName="text-[#01b7c5] font-[500]"
                qualificationClassName="text-[#394244] font-normal text-[12px]"
                qualificationDateContainerClassName="flex justify-between items-center w-full"
                dateClassName="flex items-center justify-between flex-row-reverse text-[12px]"
                EDulocationClassName="text-[#394244] text-[12px]"
                honoursClassName="text-[#394244] mt-1 text-[12px]"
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
                <h2
                  className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
                  style={{ fontSize: headingSize }}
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
                  certificationItemClassName="text-[#394244] text-[12px] leading-relaxed pl-0.5"
                  noCertificationsTextClassName="text-gray-300 italic text-[12px]"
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
                className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
                style={{ fontSize: headingSize }}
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
                descriptionClassName="text-[#394244] leading-relaxed pl-0.5 pt-1 text-[12px]"
                nameClassName="text-[#01b7c5] font-[500]"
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
                          className={`text-[1.2rem] text-[#808b8c] font-normal mb-4 border-b-2 border-[#808b8c] ${capitalizationMode}`}
                          style={{ fontSize: headingSize }}
                        >
                          {section.title || "Custom Section"}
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
                          titleClassName="text-left text-lg font-bold text-[#01b7c5]"
                          entryWrapperClassName=""
                          containerClassName=""
                          selectedColor={selectedColor}
                          descriptionClassName="text-[#394244] leading-relaxed pl-0.5 pt-1 text-[12px]"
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

        <div className="w-1/3">
          <Dubai_Sidebar
            className="text-white h-full min-h-screen"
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
        </div>
      </div>
    </div>
  );
};

export default DubaiTemplate;
