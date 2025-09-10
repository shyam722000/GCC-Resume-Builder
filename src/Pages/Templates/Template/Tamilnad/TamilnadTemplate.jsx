import React, { useContext, useRef, useEffect } from "react";
import { ResumeContext } from "../../../../context/ResumeContext";
import Tamil_sidebar from "../../Template/Tamilnad/Tamil_sidebar";
import Header from "../../Template/Dubai/Dubai_header";
import Summary from "../../Sections/Summery/Summery";
import Experience from "../../Template/Dubai/DubaiExp";
import Tamil_Education from "../../Template/Dubai/DubaiEdu";
import Languages from "../../Template/Dubai/DubaiLanguage";
import Hobbies from "../../Sections/Hobbies/Hobbies";
import Awards from "../../Sections/Awards/Awards";
import Certifications from "../../Sections/Certifications/Certifications";
import "./Tamilnadu.css";
import { convertFromRaw } from "draft-js";
import { stateToHTML } from "draft-js-export-html";
import Project from "../../Template/Dubai/Dubai_Proj";
import CustomSection from "../../Template/Delhi/DelhiCustom";

// Helper functions remain unchanged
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

const convertDraftToHTML = (description) => {
  try {
    if (!description || description === "null") return "";
    const contentState = convertFromRaw(JSON.parse(description));
    const html = stateToHTML(contentState, {
      defaultBlockTag: "p",
      blockStyleFn: (block) => {
        return { attributes: { class: "description-block" } };
      },
    });
    const cleanedHtml = html.replace(/\n/g, "").replace(/\s+/g, " ").trim();
    return `<div class="description-wrapper">${cleanedHtml}</div>`;
  } catch (error) {
    console.error("Error converting Draft.js JSON:", error);
    return "<div class='description-wrapper'><p class='description-block text-gray-400'>Error rendering description.</p></div>";
  }
};

const convertProjectDraftToHTML = (description) => {
  try {
    console.log("Raw description:", description);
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

const TamilnaduTemplate = ({
  capitalizationMode,
  selectedFontSize,
  selectedLineHeight,
  selectedDateFormat,
  iconStyle,
  profileImage,
  pageBreak,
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

  useEffect(() => {
    const timer = setTimeout(autoPaginateResume, 100);
    return () => clearTimeout(timer);
  }, [resumeData]);

  const autoPaginateResume = () => {
    const resumeContainer = resumeRef.current;
    if (!resumeContainer) return;

    const mainContent = resumeContainer.querySelector(".content");
    if (!mainContent) return;

    const pageHeight = 1122; // A4 height in pixels (at 96 DPI)
    let currentHeight = 0;
    let pageCount = 1;

    const sections = mainContent.querySelectorAll(".resume-section");
    sections.forEach((section, sectionIndex) => {
      const sectionHeading = section.querySelector("h2");
      const sectionTitle = sectionHeading?.textContent.trim();
      const headingHeight = sectionHeading ? sectionHeading.offsetHeight : 0;

      let items;
      if (sectionTitle === "Summary") {
        items = section.querySelectorAll(".summary-content > p");
      } else if (sectionTitle === "Work Experience") {
        items = section.querySelectorAll(".experience-entry");
      } else if (sectionTitle === "Education") {
        items = section.querySelectorAll(".education-entry");
      } else if (sectionTitle === "Certifications") {
        items = section.querySelectorAll(".list-disc > li");
      } else if (sectionTitle === "Projects") {
        items = section.querySelectorAll(".list-disc > li"); // Updated to handle Projects section
      } else if (sectionTitle?.includes("Custom Section") || sectionTitle) {
        items = section.querySelectorAll(".custom-section-item");
      }

      if (items && items.length > 0) {
        let itemHeightSum = headingHeight;

        items.forEach((item, itemIndex) => {
          const itemHeight = item.offsetHeight;

          if (itemHeight > pageHeight) {
            if (sectionTitle === "Work Experience") {
              const description = item.querySelector(".description-wrapper");
              if (description) {
                splitLongDescription(
                  description,
                  pageHeight - headingHeight - currentHeight
                );
              }
            }
            item.classList.add("print-page-break-avoid");
            if (currentHeight + itemHeightSum > pageHeight) {
              item.classList.add("print-page-break");
              currentHeight = itemHeight;
              itemHeightSum = itemHeight;
              pageCount++;
            } else {
              itemHeightSum += itemHeight;
            }
          } else if (currentHeight + itemHeightSum + itemHeight > pageHeight) {
            item.classList.add("print-page-break");
            currentHeight = itemHeight;
            itemHeightSum = itemHeight;
            pageCount++;
          } else {
            itemHeightSum += itemHeight;
          }
        });

        currentHeight += itemHeightSum;
      } else {
        const sectionHeight = section.offsetHeight;
        if (currentHeight + sectionHeight > pageHeight && sectionIndex > 0) {
          section.classList.add("print-page-break");
          currentHeight = sectionHeight;
          pageCount++;
        } else {
          currentHeight += sectionHeight;
        }
      }

      if (currentHeight > pageHeight) {
        currentHeight = currentHeight % pageHeight;
      }
    });

    const totalHeight = mainContent.scrollHeight;
    const pages = Math.ceil(totalHeight / pageHeight);
    const sidebar = resumeContainer.querySelector(".sidebar");
    if (sidebar) {
      sidebar.style.height = `${pages * pageHeight}px`;
      sidebar.style.backgroundSize = `100% ${pages * pageHeight}px`;
    }
  };

  const splitLongDescription = (descriptionElement, maxHeight) => {
    const paragraphs = descriptionElement.querySelectorAll(
      "p.description-block"
    );
    let currentHeight = 0;
    let currentPageBreakIndex = -1;

    paragraphs.forEach((p, index) => {
      const pHeight = p.offsetHeight;
      if (currentHeight + pHeight > maxHeight && currentPageBreakIndex >= 0) {
        const breakPoint = document.createElement("div");
        breakPoint.classList.add("print-page-break");
        descriptionElement.insertBefore(
          breakPoint,
          paragraphs[currentPageBreakIndex + 1]
        );
        currentHeight = pHeight;
        currentPageBreakIndex = index;
      } else {
        currentHeight += pHeight;
        currentPageBreakIndex = index;
      }
    });
  };

  return (
    <div
      id="resumeContainer"
      ref={resumeRef}
      className={`Tamilnad-template flex bg-white shadow-lg overflow-hidden w-full min-h-screen text-left`}
      style={{
        "--primary-color": selectedColor,
        fontFamily: selectedFont,
      }}
    >
      <div
        className={`content w-2/3 p-6`}
        style={{ fontSize: `${selectedFontSize}px` }}
      >
        <div className="resume-sectionheader pb-5">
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
            contactIndividualClassName="flex space-x-1 gap-1 items-center mr-2 text-[#515658]"
            contactClassName="flex flex-wrap items-center text-[12px] mt-1 gap-1 mb-0 w-full"
            capitalizationMode="text-[#394244] font-[600] text-[32px]"
            jobTitleClassName="text-[#4299e1] font-normal text-lg text-[19.2px]"
            subheadingSize={subheadingSize}
            lineHeight={selectedLineHeight}
          />
        </div>

        {resumeData.profile &&
          resumeData.profile.replace(/<[^>]*>/g, "").trim().length > 0 && (
            <div className="resume-section">
              <h2
                className={`text-[19.2px] font-normal mb-4 text-[#394244] border-b-2 ${capitalizationMode}`}
                style={{ fontSize: headingSize }}
              >
                Summary
              </h2>
              <Summary
                style={{ fontSize: descriptionSize, color: "#394244" }}
                profile={resumeData.profile?.replace(/style="[^"]*"/g, "")}
                selectedColor={selectedColor}
                className=""
                capitalizationMode={capitalizationMode}
                summaryClassName="text-[#394244] text-left summary-content"
                lineHeight={selectedLineHeight}
                descriptionSize={descriptionSize}
              />
            </div>
          )}

        {resumeData.workExperience &&
          !isArrayEmpty(resumeData.workExperience) && (
            <div className="resume-section">
              <h2
                className={`text-[19.2px] font-normal mb-4 text-[#394244] border-b-2 ${capitalizationMode}`}
                style={{ fontSize: headingSize }}
              >
                Experience
              </h2>
              <Experience
                workExperience={
                  resumeData.workExperience
                    ? resumeData.workExperience.map((job) => ({
                        ...job,
                        description: convertDraftToHTML(job.description),
                      }))
                    : []
                }
                selectedColor={selectedColor}
                selectedDateFormat={resumeData.selectedDateFormat}
                className="text-left"
                capitalizationMode={capitalizationMode}
                experienceContainerClassName=""
                positionCompanyContainerClassName="flex flex-col"
                companyClassName="text-[#4299e1] font-normal"
                positionDateContainerClassName="flex justify-between w-full"
                positionClassName="text-[#394244] font-normal"
                dateplaceContainerClassName="flex items-center justify-between mt-0.5 flex-row-reverse"
                locationClassName="text-[#394244] text-left"
                dateClassName="text-[#394244] text-right"
                descriptionClassName="text-[#394244] pl-0.5 mt-2 avoid-break "
                subheadingSize={subheadingSize}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.education && resumeData.education.length > 0 && (
          <div className="resume-section">
            <h2
              className={`text-[19.2px] font-normal mb-4 text-[#394244] border-b-2 ${capitalizationMode}`}
              style={{ fontSize: headingSize }}
            >
              Education
            </h2>
            <Tamil_Education
              education={resumeData.education}
              selectedColor={selectedColor}
              sectionClassName="text-left flex flex-col gap-4"
              entryWrapperClassName="education-entry"
              dateClassName="text-[#394244]"
              instituteClassName="text-[#4299e1] font-[500]"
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

        {resumeData.certifications &&
          !isDraftContentEmpty(resumeData.certifications) && (
            <div className="resume-section">
              <h2
                className={`text-[19.2px] font-normal mb-4 text-[#394244] border-b-2 ${capitalizationMode}`}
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
                certificationItemClassName="text-[#394244] leading-relaxed certification-item pl-0.5 pt-1"
                noCertificationsTextClassName="text-gray-400 italic"
                capitalizationMode={capitalizationMode}
                descriptionSize={descriptionSize}
                lineHeight={selectedLineHeight}
              />
            </div>
          )}

        {resumeData.projects &&
          !isArrayEmpty(resumeData.projects) && (
            <div className="resume-section">
              <h2
                className={`text-[19.2px] font-normal mb-4 text-[#394244] border-b-2 ${capitalizationMode}`}
                style={{ fontSize: headingSize }}
              >
                Projects
              </h2>
              {resumeData.projects.map((project, index) => (
                <div key={index} className="text-left">
                  <h3
                    className="text-[#4299e1] font-[500]"
                    style={{ fontSize: subheadingSize }}
                  >
                    {project.name}
                  </h3>
                  <div
                    className="list-disc space-y-1 text-[#394244] leading-relaxed pl-0.5 pt-1 project-item"
                    style={{ fontSize: descriptionSize, lineHeight: selectedLineHeight }}
                    dangerouslySetInnerHTML={{
                      __html: convertProjectDraftToHTML(project.description),
                    }}
                  />
                </div>
              ))}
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
                        style={{ fontSize: headingSize }}
                        className={`text-[19.2px] font-normal mb-4 text-[#394244] border-b-2 ${capitalizationMode}`}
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
                        entryWrapperClassName="custom-section-item"
                        containerClassName=""
                        selectedColor={selectedColor}
                        descriptionClassName="text-[#394244] text-[12px] leading-relaxed pl-0.5 pt-1 custom-section-item"
                        nameClassName="text-[#424b4e] font-[600]"
                        descriptionSize={descriptionSize}
                        lineHeight={selectedLineHeight}
                      />
                    </div>
                  )
              )}
            </div>
          )}
      </div>
      <div
        className="sidebar w-1/3"
        style={{
          "--sidebar-bg-color": selectedColor,
        }}
      >
        <Tamil_sidebar
          className="text-white h-full min-h-screen"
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
      </div>
    </div>
  );
};

export default TamilnaduTemplate;