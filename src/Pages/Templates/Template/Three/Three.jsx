import React, { useContext, useEffect, useState, useRef } from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  PDFViewer,
  PDFDownloadLink,
  pdf,
  Svg,
  Path,
  Rect,
  G,
  Circle,
} from "@react-pdf/renderer";
import { ResumeContext } from "../../../../context/ResumeContext";
import { format, isValid, parseISO } from "date-fns";
import { convertFromRaw } from "draft-js";

const htmlToPlainText = (html) => {
  if (!html || html === "null") return "";
  return html
    .replace(/&nbsp;/g, " ") // convert HTML entity to space
    .replace(/<[^>]+>/g, "") // remove HTML tags
    .replace(/ {3,}/g, "  ") // collapse 3+ spaces into 2
    .replace(/[\t\r\n]+/g, " ") // collapse tabs/newlines
    .trim();
};

const renderDraftContentForProjects = (
  description,
  styles,
  minBlocksFirstPage = 2
) => {
  try {
    if (!description || description === "null") {
      return {
        firstFew: <Text></Text>,
        remaining: null,
      };
    }
    const parsedContent = JSON.parse(description);
    if (!parsedContent.blocks) {
      console.error("Invalid Draft.js content structure:", parsedContent);
      return {
        firstFew: <Text></Text>,
        remaining: null,
      };
    }
    const contentState = convertFromRaw(parsedContent);
    const blocks = contentState.getBlocksAsArray();

    const filteredBlocks = blocks.filter((block) => block.getText().trim());

    if (filteredBlocks.length === 0) {
      return {
        firstFew: <Text></Text>,
        remaining: null,
      };
    }

    const firstFewBlocks = filteredBlocks.slice(
      0,
      Math.min(minBlocksFirstPage, filteredBlocks.length)
    );
    const remainingBlocks = filteredBlocks.slice(minBlocksFirstPage);

    let orderedListCounter = 0;

    const renderBlock = (block, blockIndex) => {
      const text = block.getText().trim();
      const blockType = block.getType();
      const styleRanges =
        parsedContent.blocks[blockIndex].inlineStyleRanges || [];

      if (!text) return null;

      let bullet = null;
      if (
        blockType === "unordered-list-item" ||
        blockType === "ordered-list-item"
      ) {
        if (blockType === "unordered-list-item") {
          bullet = <Text style={styles.listBullet}>•</Text>;
        } else {
          if (
            blockIndex === 0 ||
            filteredBlocks[blockIndex - 1].getType() !== "ordered-list-item"
          ) {
            orderedListCounter = 1;
          } else {
            orderedListCounter++;
          }
          bullet = <Text style={styles.listNumber}>{orderedListCounter}.</Text>;
        }

        return (
          <View key={blockIndex} style={styles.listItemContainer} wrap={false}>
            {bullet}
            <Text style={styles.paragraphText}>
              {renderStyledTextSegments(text, styleRanges, styles)}
            </Text>
          </View>
        );
      }

      orderedListCounter = 0;
      return (
        <View key={blockIndex} wrap={false}>
          <Text style={styles.paragraphText}>
            {renderStyledTextSegments(text, styleRanges, styles)}
          </Text>
        </View>
      );
    };

    const firstFew = firstFewBlocks.map((block, index) =>
      renderBlock(block, index)
    );
    const remaining =
      remainingBlocks.length > 0
        ? remainingBlocks.map((block, index) =>
            renderBlock(block, index + minBlocksFirstPage)
          )
        : null;

    return { firstFew, remaining };
  } catch (error) {
    console.error(
      "Error rendering Draft.js content for Projects:",
      error,
      "Raw description:",
      description
    );
    return {
      firstFew: <Text> {error.message}</Text>,
      remaining: null,
    };
  }
};

// Render general Draft.js content
const renderDraftContent = (description, styles, minBlocksFirstPage = 2) => {
  try {
    if (!description || description === "null") {
      return {
        firstFew: <Text></Text>,
        remaining: null,
      };
    }
    const parsedContent = JSON.parse(description);
    if (!parsedContent.blocks) {
      console.error("Invalid Draft.js content structure:", parsedContent);
      return {
        firstFew: <Text></Text>,
        remaining: null,
      };
    }
    const contentState = convertFromRaw(parsedContent);
    const blocks = contentState.getBlocksAsArray();

    const filteredBlocks = blocks.filter((block) => block.getText().trim());

    if (filteredBlocks.length === 0) {
      return {
        firstFew: <Text></Text>,
        remaining: null,
      };
    }

    const firstFewBlocks = filteredBlocks.slice(
      0,
      Math.min(minBlocksFirstPage, filteredBlocks.length)
    );
    const remainingBlocks = filteredBlocks.slice(minBlocksFirstPage);

    let orderedListCounter = 0;

    const renderBlock = (block, blockIndex) => {
      const text = block.getText().trim();
      const blockType = block.getType();
      const styleRanges =
        parsedContent.blocks[blockIndex].inlineStyleRanges || [];

      if (!text) return null;

      let bullet = null;
      if (
        blockType === "unordered-list-item" ||
        blockType === "ordered-list-item"
      ) {
        if (blockType === "unordered-list-item") {
          bullet = <Text style={styles.listBullet}>•</Text>;
        } else {
          if (
            blockIndex === 0 ||
            filteredBlocks[blockIndex - 1].getType() !== "ordered-list-item"
          ) {
            orderedListCounter = 1;
          } else {
            orderedListCounter++;
          }
          bullet = <Text style={styles.listNumber}>{orderedListCounter}.</Text>;
        }

        return (
          <View key={blockIndex} style={styles.listItemContainer}>
            {bullet}
            <Text style={styles.listText}>
              {renderStyledTextSegments(text, styleRanges, styles)}
            </Text>
          </View>
        );
      }

      orderedListCounter = 0;
      return (
        <Text key={blockIndex} style={styles.paragraph}>
          {renderStyledTextSegments(text, styleRanges, styles)}
        </Text>
      );
    };

    const firstFew = firstFewBlocks.map((block, index) =>
      renderBlock(block, index)
    );
    const remaining =
      remainingBlocks.length > 0
        ? remainingBlocks.map((block, index) =>
            renderBlock(block, index + minBlocksFirstPage)
          )
        : null;

    return { firstFew, remaining };
  } catch (error) {
    console.error(
      "Error rendering Draft.js content:",
      error,
      "Raw description:",
      description
    );
    return {
      firstFew: <Text> {error.message}</Text>,
      remaining: null,
    };
  }
};

// Render Draft.js content for Certifications
const renderDraftContentForCertifications = (description, styles) => {
  try {
    if (!description || description === "null") {
      return {
        firstOne: <Text></Text>,
        remaining: null,
      };
    }
    const parsedContent = JSON.parse(description);
    if (!parsedContent.blocks) {
      console.error("Invalid Draft.js content structure:", parsedContent);
      return {
        firstOne: <Text></Text>,
        remaining: null,
      };
    }
    const contentState = convertFromRaw(parsedContent);
    const blocks = contentState.getBlocksAsArray();

    const filteredBlocks = blocks.filter((block) => block.getText().trim());

    if (filteredBlocks.length === 0) {
      return {
        firstOne: <Text></Text>,
        remaining: null,
      };
    }

    const firstBlock = filteredBlocks.slice(0, 2);
    const remainingBlocks = filteredBlocks.slice(2);

    let orderedListCounter = 0;

    const renderBlock = (block, blockIndex) => {
      const text = block.getText().trim();
      const blockType = block.getType();
      const styleRanges =
        parsedContent.blocks[blockIndex].inlineStyleRanges || [];

      if (!text) return null;

      let bullet = null;
      if (
        blockType === "unordered-list-item" ||
        blockType === "ordered-list-item"
      ) {
        if (blockType === "unordered-list-item") {
          bullet = <Text style={styles.listBullet}>•</Text>;
        } else {
          if (
            blockIndex === 0 ||
            filteredBlocks[blockIndex - 1].getType() !== "ordered-list-item"
          ) {
            orderedListCounter = 1;
          } else {
            orderedListCounter++;
          }
          bullet = <Text style={styles.listNumber}>{orderedListCounter}.</Text>;
        }

        return (
          <View key={blockIndex} style={styles.listItemContainer} wrap={false}>
            {bullet}
            {renderStyledTextSegments(text, styleRanges, styles)}
          </View>
        );
      }

      orderedListCounter = 0;
      return (
        <View key={blockIndex} wrap={false}>
          {renderStyledTextSegments(text, styleRanges, styles)}
        </View>
      );
    };

    const firstOne = firstBlock.map((block, index) =>
      renderBlock(block, index)
    );
    const remaining =
      remainingBlocks.length > 0
        ? remainingBlocks.map((block, index) => renderBlock(block, index + 2))
        : null;

    return { firstOne, remaining };
  } catch (error) {
    console.error(
      "Error rendering Draft.js content:",
      error,
      "Raw description:",
      description
    );
    return {
      firstOne: <Text> {error.message}</Text>,
      remaining: null,
    };
  }
};

// Check if Certifications content is empty
const isCertificationContentEmpty = (certifications) => {
  if (!certifications || !Array.isArray(certifications.blocks)) return true;
  return certifications.blocks.every(
    (block) => !block.text || block.text.trim() === ""
  );
};

// Check if Projects section is empty
const isProjectsSectionEmpty = (projects) => {
  if (!Array.isArray(projects)) return true;
  return projects.every((project) => {
    const isNameEmpty = !project.name || project.name.trim() === "";
    const isDescriptionEmpty =
      !project.description ||
      !Array.isArray(project.description.blocks) ||
      project.description.blocks.every(
        (block) => !block.text || block.text.trim() === ""
      );
    return isNameEmpty && isDescriptionEmpty;
  });
};

// Check if a Custom section is empty
const isCustomSectionEmpty = (section) => {
  const isTitleEmpty = !section.title || section.title.trim() === "";
  const isDescriptionEmpty =
    !section.description ||
    !Array.isArray(section.description.blocks) ||
    section.description.blocks.every(
      (block) => !block.text || block.text.trim() === ""
    );
  return isTitleEmpty && isDescriptionEmpty;
};

const renderDraftContentForSkills = (description, styles) => {
  try {
    if (!description || description === "null") {
      return {
        firstOne: <Text></Text>,
        remaining: null,
      };
    }

    const parsedContent = JSON.parse(description);
    if (!parsedContent.blocks) {
      return {
        firstOne: <Text></Text>,
        remaining: null,
      };
    }

    const contentState = convertFromRaw(parsedContent);
    const blocks = contentState.getBlocksAsArray();
    const filteredBlocks = blocks.filter((block) => block.getText().trim());

    if (filteredBlocks.length === 0) {
      return {
        firstOne: <Text></Text>,
        remaining: null,
      };
    }

    const skillsText = filteredBlocks.map((block) => block.getText().trim());

    const skillItems = skillsText.map((skill, index) => (
      <Text key={index} style={styles.skillText}>
        {index !== 0 && " • "}
        {skill}
      </Text>
    ));

    const firstOne = (
      <View style={{ flexDirection: "row", flexWrap: "wrap" }}>
        {skillItems}
      </View>
    );

    return { firstOne, remaining: null };
  } catch (error) {
    console.error("Error rendering Skills:", error);
    return {
      firstOne: <Text> {error.message}</Text>,
      remaining: null,
    };
  }
};

// Proficiency levels mapping
const proficiencyLevels = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Fluent: 4,
  Native: 5,
};
// Render Languages
const renderLanguages = (languages, styles, heading) => {
  if (!languages || languages.length === 0) {
    return <Text></Text>;
  }

  const renderLanguageEntry = (lang, index) => {
    const filledCircles = proficiencyLevels[lang.proficiency] || 0;
    return (
      <View key={index} style={styles.languageItemContainer} wrap={false}>
        <Text style={styles.languageName}>{lang.language}</Text>

        <View style={styles.languageCircles}>
          <Text style={styles.languageProficiency}>{lang.proficiency}</Text>
          <Svg width={50} height={10}>
            {[...Array(5)].map((_, circleIndex) => (
              <Circle
                key={circleIndex}
                cx={circleIndex * 10 + 5}
                cy={5}
                r={3}
                fill={circleIndex < filledCircles ? "#394244" : "#D3D3D3"}
                strokeWidth={1}
              />
            ))}
          </Svg>
        </View>
      </View>
    );
  };

  const validLanguages = languages.filter(
    (lang) => typeof lang.language === "string" && lang.language.trim() !== ""
  );

  if (validLanguages.length === 0) {
    return <Text></Text>;
  }

  const firstThreeLanguages = validLanguages.slice(0, 3);
  const remainingLanguages = validLanguages.slice(3);

  const firstRowElements = firstThreeLanguages.map((lang, index) =>
    renderLanguageEntry(lang, index)
  );
  const remainingElements = remainingLanguages.map((lang, index) =>
    renderLanguageEntry(lang, index + 3)
  );

  const firstRow =
    firstRowElements.length > 0 ? (
      <View key="row-0" style={styles.languageRow} wrap={false}>
        {firstRowElements[0] || <View style={styles.languageItemContainer} />}
        {firstRowElements[1] || <View style={styles.languageItemContainer} />}
        {firstRowElements[2] || <View style={styles.languageItemContainer} />}
      </View>
    ) : null;

  const remainingRows = [];
  for (let i = 0; i < remainingElements.length; i += 3) {
    const rowLanguages = remainingElements.slice(i, i + 3);
    remainingRows.push(
      <View key={`row-${i / 3 + 1}`} style={styles.languageRow} wrap={false}>
        {rowLanguages[0] || <View style={styles.languageItemContainer} />}
        {rowLanguages[1] || <View style={styles.languageItemContainer} />}
        {rowLanguages[2] || <View style={styles.languageItemContainer} />}
      </View>
    );
  }

  return (
    <>
      {firstRow && (
        <View wrap={false}>
          <Text style={styles.heading}>{heading}</Text>
          {firstRow}
        </View>
      )}
      {remainingRows.length > 0 && remainingRows}
    </>
  );
};

const renderHobbies = (hobbies, styles) => {
  if (!hobbies || hobbies.length === 0) {
    return <Text></Text>;
  }

  const hobbyItems = hobbies.map((hobby, index) => (
    <Text key={index} style={styles.skillText}>
      {index !== 0 && " • "}
      {hobby}
    </Text>
  ));

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap" }}>{hobbyItems}</View>
  );
};

const renderPersonalDetails = (personalDetails, styles) => {
  const {
    dateOfBirth,
    nationality,
    maritalStatus,
    visaStatus,
    gender,
    religion,
    passport,
    other,
  } = personalDetails;

  const details = [
    { label: "Date of Birth", value: dateOfBirth },
    { label: "Nationality", value: nationality },
    { label: "Marital Status", value: maritalStatus },
    { label: "Visa Status", value: visaStatus },
    { label: "Gender", value: gender },
    { label: "Religion", value: religion },
    { label: "Passport", value: passport },
    { label: "Other", value: other },
  ];

  const filteredDetails = details.filter(
    (detail) => detail.value && detail.value.trim() !== ""
  );

  if (filteredDetails.length === 0) {
    return null;
  }

  const firstThreeDetails = filteredDetails.slice(0, 3);
  const remainingDetails = filteredDetails.slice(3);

  const renderDetailItem = (detail, index) => (
    <View key={index} style={styles.personalDetailItem} wrap={false}>
      <Text style={styles.sidebarText}>
        <Text style={styles.label}>{detail.label}</Text>: {detail.value}
      </Text>
    </View>
  );

  const firstRow =
    firstThreeDetails.length > 0 ? (
      <View key="row-0" style={styles.personalDetailsRow} wrap={false}>
        {firstThreeDetails[0] ? (
          renderDetailItem(firstThreeDetails[0], 0)
        ) : (
          <View style={styles.personalDetailItem} />
        )}
        {firstThreeDetails[1] ? (
          renderDetailItem(firstThreeDetails[1], 1)
        ) : (
          <View style={styles.personalDetailItem} />
        )}
        {firstThreeDetails[2] ? (
          renderDetailItem(firstThreeDetails[2], 2)
        ) : (
          <View style={styles.personalDetailItem} />
        )}
      </View>
    ) : null;

  const remainingRows = [];
  for (let i = 0; i < remainingDetails.length; i += 3) {
    const rowDetails = remainingDetails.slice(i, i + 3);
    remainingRows.push(
      <View
        key={`row-${i / 3 + 1}`}
        style={styles.personalDetailsRow}
        wrap={false}
      >
        {rowDetails[0] ? (
          renderDetailItem(rowDetails[0], i)
        ) : (
          <View style={styles.personalDetailItem} />
        )}
        {rowDetails[1] ? (
          renderDetailItem(rowDetails[1], i + 1)
        ) : (
          <View style={styles.personalDetailItem} />
        )}
        {rowDetails[2] ? (
          renderDetailItem(rowDetails[2], i + 2)
        ) : (
          <View style={styles.personalDetailItem} />
        )}
      </View>
    );
  }

  return (
    <>
      {firstRow}
      {remainingRows.length > 0 && remainingRows}
    </>
  );
};

// Render styled text segments (general content)
const renderStyledTextSegments = (text, styleRanges, styles) => {
  if (styleRanges.length === 0) {
    return <Text style={styles.description}>{text}</Text>;
  }

  const segments = [];
  let pointer = 0;
  const sortedRanges = [...styleRanges].sort((a, b) => a.offset - b.offset);

  while (pointer < text.length) {
    let applicableStyles = [];
    let nextPointer = text.length;

    sortedRanges.forEach((range) => {
      const rangeEnd = range.offset + range.length;

      if (pointer >= range.offset && pointer < rangeEnd) {
        applicableStyles.push(range.style);
        nextPointer = Math.min(nextPointer, rangeEnd);
      } else if (range.offset > pointer) {
        nextPointer = Math.min(nextPointer, range.offset);
      }
    });

    const segmentText = text.slice(pointer, nextPointer);
    const segmentStyle = {
      ...styles.description,
      fontWeight: applicableStyles.includes("BOLD") ? "bold" : "normal",
      fontStyle: applicableStyles.includes("ITALIC") ? "italic" : "normal",
    };

    segments.push(
      <Text key={`seg-${pointer}`} style={segmentStyle}>
        {segmentText}
      </Text>
    );

    pointer = nextPointer;
  }
  return <Text style={styles.description}>{segments}</Text>;
};

const renderDraftContentForAwards = (description, styles, heading) => {
  try {
    if (!description || description === "null") {
      return <Text></Text>;
    }

    const parsedContent = JSON.parse(description);
    if (!parsedContent.blocks) {
      return <Text></Text>;
    }

    const contentState = convertFromRaw(parsedContent);
    const blocks = contentState.getBlocksAsArray();
    const filteredBlocks = blocks.filter((block) => block.getText().trim());

    if (filteredBlocks.length === 0) {
      return <Text></Text>;
    }

    let orderedListCounter = 0;

    const renderBlock = (block, blockIndex) => {
      const text = block.getText().trim();
      const blockType = block.getType();
      const styleRanges =
        parsedContent.blocks[blockIndex].inlineStyleRanges || [];

      if (!text) return null;

      let bullet = null;
      if (
        blockType === "unordered-list-item" ||
        blockType === "ordered-list-item"
      ) {
        if (blockType === "unordered-list-item") {
          bullet = <Text style={styles.sidebarBullet}>•</Text>;
        } else {
          if (
            blockIndex === 0 ||
            filteredBlocks[blockIndex - 1].getType() !== "ordered-list-item"
          ) {
            orderedListCounter = 1;
          } else {
            orderedListCounter++;
          }
          bullet = (
            <Text style={styles.sidebarListNumber}>{orderedListCounter}.</Text>
          );
        }

        return (
          <View key={blockIndex} style={styles.awardItemContainer}>
            <View style={{ flexDirection: "row", alignItems: "flex-start" }}>
              {bullet}
              <View style={{ flex: 1 }}>
                {renderStyledTextSegmentsForAwards(text, styleRanges, styles)}
              </View>
            </View>
          </View>
        );
      }

      orderedListCounter = 0;
      return (
        <View key={blockIndex} style={styles.awardItemContainer}>
          {renderStyledTextSegmentsForAwards(text, styleRanges, styles)}
        </View>
      );
    };

    const firstThreeBlocks = filteredBlocks.slice(0, 3);
    const remainingBlocks = filteredBlocks.slice(3);

    const firstThreeElements = firstThreeBlocks.map((block, index) =>
      renderBlock(block, index)
    );

    const remainingElements =
      remainingBlocks.length > 0
        ? remainingBlocks.map((block, index) => renderBlock(block, index + 3))
        : null;

    const firstRow =
      firstThreeElements.length > 0 ? (
        <View key="row-0" style={styles.awardRow} wrap={false}>
          {firstThreeElements[0] || <View style={styles.awardItemContainer} />}
          {firstThreeElements[1] || <View style={styles.awardItemContainer} />}
          {firstThreeElements[2] || <View style={styles.awardItemContainer} />}
        </View>
      ) : null;

    const remainingRows = [];
    if (remainingElements) {
      for (let i = 0; i < remainingElements.length; i += 3) {
        const rowAwards = remainingElements.slice(i, i + 3);
        remainingRows.push(
          <View key={`row-${i / 3 + 1}`} style={styles.awardRow} wrap={false}>
            {rowAwards[0] || <View style={styles.awardItemContainer} />}
            {rowAwards[1] || <View style={styles.awardItemContainer} />}
            {rowAwards[2] || <View style={styles.awardItemContainer} />}
          </View>
        );
      }
    }

    return (
      <>
        {firstRow && (
          <View wrap={false}>
            <Text style={styles.heading}>{heading}</Text>
            {firstRow}
          </View>
        )}
        {remainingRows.length > 0 && remainingRows}
      </>
    );
  } catch (error) {
    return <Text> {error.message}</Text>;
  }
};

// Updated renderStyledTextSegmentsForAwards to ensure proper wrapping
const renderStyledTextSegmentsForAwards = (text, styleRanges, styles) => {
  if (styleRanges.length === 0) {
    return <Text style={styles.sidebarDescription}>{text}</Text>;
  }

  const segments = [];
  let pointer = 0;
  const sortedRanges = [...styleRanges].sort((a, b) => a.offset - b.offset);

  while (pointer < text.length) {
    let applicableStyles = [];
    let nextPointer = text.length;

    sortedRanges.forEach((range) => {
      const rangeEnd = range.offset + range.length;

      if (pointer >= range.offset && pointer < rangeEnd) {
        applicableStyles.push(range.style);
        nextPointer = Math.min(nextPointer, rangeEnd);
      } else if (range.offset > pointer) {
        nextPointer = Math.min(nextPointer, range.offset);
      }
    });

    const segmentText = text.slice(pointer, nextPointer);
    const segmentStyle = {
      ...styles.sidebarDescription,
      fontWeight: applicableStyles.includes("BOLD") ? "bold" : "normal",
      fontStyle: applicableStyles.includes("ITALIC") ? "italic" : "normal",
    };

    segments.push(
      <Text key={`seg-${pointer}`} style={segmentStyle}>
        {segmentText}
      </Text>
    );

    pointer = nextPointer;
  }

  return <Text style={styles.sidebarDescription}>{segments}</Text>;
};

import RobotoBold from "../../../../components/FONTS/Roboto/Roboto_Bold.ttf";
import RobotoItalic from "../../../../components/FONTS/Roboto/Roboto-Italic.ttf";
import RobotoBoldItalic from "../../../../components/FONTS/Roboto/Roboto-BoldItalic.ttf";
import RobotoRegular from "../../../../components/FONTS/Roboto/Roboto-Regular.ttf";

import PoppinsRegular from "../../../../components/FONTS/Poppins/Poppins-Regular.ttf";
import PoppinsBold from "../../../../components/FONTS/Poppins/Poppins-Bold.ttf";
import PoppinsItalic from "../../../../components/FONTS/Poppins/Poppins-Italic.ttf";
import PoppinsBoldItalic from "../../../../components/FONTS/Poppins/Poppins-BoldItalic.ttf";

Font.register({
  family: "Roboto",
  fonts: [
    { src: RobotoRegular },
    { src: RobotoBold, fontWeight: "bold" },
    { src: RobotoItalic, fontStyle: "italic" },
    { src: RobotoBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Poppins",
  fonts: [
    { src: PoppinsRegular },
    { src: PoppinsBold, fontWeight: 500 },
    { src: PoppinsItalic, fontStyle: "italic" },
    { src: PoppinsBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

const Three = () => {
  const { resumeData } = useContext(ResumeContext);
  const iframeRef = useRef(null);

  const {
    primaryColor = "#394244",
    capitalizationMode = "none",
    selectedFont = "Roboto",
    selectedFontSize,
    selectedSubheadingFontSize,
    selectedLineHeight,
    lineHeight,
    selectedDateFormat = "yyyy-MM-dd",
    hobbies,
    dateOfBirth,
    nationality,
    maritalStatus,
    visaStatus,
    gender,
    religion,
    passport,
    other,
  } = resumeData || {};
  const { iconStyle = "default" } = resumeData;

  const formatDate = (dateString, formatOption) => {
    if (!dateString || dateString.toLowerCase() === "present") return "Present";
    const date =
      typeof dateString === "string"
        ? parseISO(dateString)
        : new Date(dateString);
    if (!isValid(date)) return "Invalid Date";

    switch (formatOption) {
      case "dd/mm/yyyy":
        return format(date, "dd/MM/yyyy");
      case "mm/dd/yyyy":
        return format(date, "MM/dd/yyyy");
      case "yyyy/mm/dd":
        return format(date, "yyyy/MM/dd");
      case "yyyy-mm-dd":
        return format(date, "yyyy-MM-dd");
      case "mm-yyyy":
        return format(date, "MM-yyyy");
      case "yyyy":
        return format(date, "yyyy");
      default:
        return format(date, "yyyy-MM-dd");
    }
  };

  const renderIcon = (icon) => {
    if (iconStyle !== "none") {
      return icon;
    }
    return null;
  };

  // Define styles within the same file
  const dynamicStyles = StyleSheet.create({
    page: {
      flexDirection: "row",
      width: "100%",
      size: "A4",
      position: "relative",
    },
    mainContent: {
      width: "100%",
      paddingLeft: 30,
      paddingRight: 30,
      lineHeight: 1.5,
      color: "#394244",
      backgroundColor: "white",
      fontFamily: selectedFont,
    },
    spacer: {
      height: 30,
    },
    section: {
      marginBottom: 18,
      // border:"1px",
    },
    heading: {
      fontSize: 4 + selectedFontSize,
      fontWeight: "500",
      marginBottom: 6,
      paddingBottom: 0,
      color: primaryColor || "#000000",

      textAlign: "center",
      lineHeight: 1.3,
      // color: "#515658",
      borderBottomWidth: 1,
      borderBottomColor: "#515658",
      textTransform:
        capitalizationMode === "uppercase"
          ? "uppercase"
          : capitalizationMode === "capitalize"
          ? "capitalize"
          : "none",
    },
    summary: {
      fontSize: 1 + selectedFontSize,
      lineHeight: lineHeight,
    },
    experienceEntry: {},
    company: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 400,
      lineHeight: lineHeight,
      color: "#000000",
    },
    position: {
      fontSize: 3 + selectedFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
      marginBottom: 1,
    },
    date: {
      fontSize: 1 + selectedFontSize,
      textAlign: "right",
      lineHeight: lineHeight,
    },
    description: {
      fontSize: 1 + selectedFontSize,
      marginBottom: 0,
      lineHeight: lineHeight,
      fontFamily: selectedFont,
    },
    listItemContainer: {
      flexDirection: "row",
      alignItems: "flex-start",
      width: "100%",
      marginBottom: 2,
      gap: 2,
    },
    listBullet: {
      fontSize: 1 + selectedFontSize,
      marginRight: 2,
      lineHeight: lineHeight,
    },
    listNumber: {
      fontSize: 1 + selectedFontSize,
      marginRight: 2,
      lineHeight: lineHeight,
    },
    skillText: {
      fontSize: 1 + selectedFontSize,
      marginRight: 6,
      lineHeight: lineHeight,
    },
    listText: {
      fontSize: 10,
      flexShrink: 1,
      lineHeight: 1.4,
      wordBreak: "break-word",
      width: "100%",
    },
    paragraph: {
      fontSize: 10,

      flexShrink: 1,
      wordBreak: "break-word",
      width: "100%",
    },

    paragraphText: {
      fontSize: 10,

      flexShrink: 1,
      wordBreak: "break-word",
      width: "100%",
    },
    educationEntry: {
      lineHeight: lineHeight,
    },
    projectsheading: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
      marginBottom: 3,
    },
    qualification: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
    },
    institute: {
      fontSize: 3 + selectedFontSize,
      fontWeight: 400,
      color: "#000000",
      lineHeight: lineHeight,
    },
    cityCountry: {
      fontSize: 1 + selectedFontSize,
      color: "#444",
      lineHeight: lineHeight,
    },
    honours: {
      fontSize: 1 + selectedFontSize,
      lineHeight: lineHeight,
      marginTop: 4,
    },
    languageRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8, // Space between rows
    },
    languageItemContainer: {
      // width: "28%",
      flexDirection: "row",

      alignItems: "center",
      justifyContent: "space-between",
    },

    languageName: {
      fontSize: 1 + selectedFontSize,
      //   width: "25%",
      // backgroundColor:"red",
      lineHeight: lineHeight,
      marginRight: 5,
      // backgroundColor:"yellow",
    },
    languageCircles: {
      flexDirection: "row",
      fontSize: 0.3 + selectedFontSize,
      alignItems: "center",
      // width: "40%",
      // backgroundColor:"red",
      gap: 1,
      justifyContent: "flex-end",
      lineHeight: lineHeight,
    },
    languageProficiency: {
      fontSize: 0.3 + selectedFontSize,
      // width: "35%",
      marginRight: 5,
      // alignItems:"center",

      lineHeight: lineHeight,
    },

    label: {
      // width: '60%',
      lineHeight: lineHeight,
      color: "#394244",
      fontWeight: "600",
      fontSize: 2 + selectedFontSize,
    },
    sidebarText: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      lineHeight: lineHeight,
    },
    sidebarBullet: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      marginRight: 5,
      lineHeight: lineHeight,
    },
    sidebarListNumber: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      marginRight: 5,
      lineHeight: lineHeight,
    },
    sidebarDescription: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      marginTop: 0,
      lineHeight: lineHeight,
      fontFamily: selectedFont,
      wordBreak: "break-word", // Ensure text breaks properly
      flexShrink: 1, // Allow text to shrink if needed
      flexWrap: "wrap",
    },
    awardRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
      gap: 5, // Add small gap between columns
    },
    awardItemContainer: {
      width: "31%", // Adjust width for 3 columns (33% - spacing)
      flexDirection: "column",
      flexWrap: "wrap",
    },
    personalDetailsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
      gap: 5, // Add small gap between columns
    },
    personalDetailItem: {
      // width: "31%",
      flexDirection: "column",
      flexWrap: "wrap",
    },
  });

  const PdfDocument = (
    <Document>
      <Page size="A4" style={dynamicStyles.page} wrap>
        <View style={dynamicStyles.mainContent} wrap>
          <View style={dynamicStyles.spacer} fixed />
          <Text
            style={{
              fontSize: 16,
              fontWeight: 700,
              lineHeight: 1,
              marginBottom: 4,
              textAlign: "center",
              fontFamily: selectedFont,
              color: primaryColor || "#111111",
            }}
          >
            {resumeData.firstName} {resumeData.lastName}
          </Text>
          <Text
            style={{
              textAlign: "center",
              fontSize: 4 + selectedFontSize,
              marginBottom: 3,
              lineHeight: lineHeight,
              fontWeight: 400,
              color: "#000000",
            }}
          >
            {resumeData.jobTitle}
          </Text>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: 15,
              paddingLeft: 25,
              color: "red",
              paddingRight: 25,
              lineHeight: 0.1 + lineHeight,
            }}
          >
            {typeof resumeData.phone === "string" &&
            resumeData.phone.trim() !== "" ? (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  flexWrap: "wrap",
                  marginBottom: 0,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    marginRight: 6,
                    gap: 1,
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 2 + selectedFontSize,
                      color: "#515658",
                      lineHeight: 0.1 + lineHeight,
                    }}
                  >
                    {resumeData.phone}
                  </Text>
                </View>
              </View>
            ) : null}

            {typeof resumeData.phone === "string" &&
            resumeData.phone.trim() !== "" &&
            (typeof resumeData.email === "string" ||
              typeof resumeData.city === "string" ||
              typeof resumeData.country === "string" ||
              typeof resumeData.linkedin === "string" ||
              typeof resumeData.website === "string") ? (
              <Text
                style={{
                  fontSize: 2 + selectedFontSize,
                  color: "#515658",
                  marginRight: 6,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                •
              </Text>
            ) : null}

            {typeof resumeData.email === "string" &&
            resumeData.email.trim() !== "" ? (
              <View
                style={{
                  flexDirection: "row",
                  marginRight: 6,
                  gap: 2,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                <Text
                  style={{
                    fontSize: 2 + selectedFontSize,
                    color: "#515658",
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  {resumeData.email}
                </Text>
              </View>
            ) : null}

            {typeof resumeData.email === "string" &&
            resumeData.email.trim() !== "" &&
            ((typeof resumeData.city === "string" &&
              resumeData.city.trim() !== "") ||
              (typeof resumeData.country === "string" &&
                resumeData.country.trim() !== "") ||
              typeof resumeData.linkedin === "string" ||
              typeof resumeData.website === "string") ? (
              <Text
                style={{
                  fontSize: 2 + selectedFontSize,
                  color: "#515658",
                  marginRight: 6,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                •
              </Text>
            ) : null}

            {(typeof resumeData.city === "string" &&
              resumeData.city.trim() !== "") ||
            (typeof resumeData.country === "string" &&
              resumeData.country.trim() !== "") ? (
              <View
                style={{
                  flexDirection: "row",
                  marginRight: 6,
                  gap: 2,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                <Text
                  style={{
                    fontSize: 2 + selectedFontSize,
                    color: "#515658",
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  {(resumeData.city || "") +
                    (resumeData.city && resumeData.country ? ", " : "") +
                    (resumeData.country || "")}
                </Text>
              </View>
            ) : null}

            {(typeof resumeData.city === "string" &&
              resumeData.city.trim() !== "") ||
            (typeof resumeData.country === "string" &&
              resumeData.country.trim() !== "") ? (
              typeof resumeData.linkedin === "string" ||
              typeof resumeData.website === "string" ? (
                <Text
                  style={{
                    fontSize: 2 + selectedFontSize,
                    color: "#515658",
                    marginRight: 6,
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  •
                </Text>
              ) : null
            ) : null}

            {typeof resumeData.linkedin === "string" &&
              resumeData.linkedin.trim() !== "" && (
                <View
                  style={{
                    flexDirection: "row",
                    marginRight: 6,
                    justifyContent: "center",
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 2 + selectedFontSize,
                      color: "#515658",
                      lineHeight: 0.1 + lineHeight,
                    }}
                  >
                    {resumeData.linkedin.replace(/^https?:\/\//, "")}
                  </Text>
                </View>
              )}

            {typeof resumeData.linkedin === "string" &&
            resumeData.linkedin.trim() !== "" &&
            typeof resumeData.website === "string" ? (
              <Text
                style={{
                  fontSize: 2 + selectedFontSize,
                  color: "#515658",
                  marginRight: 6,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                •
              </Text>
            ) : null}

            {typeof resumeData.website === "string" &&
              resumeData.website.trim() !== "" && (
                <View
                  style={{
                    flexDirection: "row",
                    marginRight: 6,
                    gap: 2,
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 2 + selectedFontSize,
                      color: "#515658",
                      lineHeight: 0.1 + lineHeight,
                    }}
                  >
                    {resumeData.website.replace(/^https?:\/\//, "")}
                  </Text>
                </View>
              )}
          </View>

          {/* Summary */}
          {resumeData.profile && htmlToPlainText(resumeData.profile).trim() && (
            <View style={dynamicStyles.section} wrap>
              <Text style={dynamicStyles.heading}>Summary</Text>
              <Text style={dynamicStyles.summary}>
                {htmlToPlainText(resumeData.profile)}
              </Text>
            </View>
          )}

          {/* Experience */}
          {Array.isArray(resumeData.workExperience) &&
            resumeData.workExperience.length > 0 && (
              <View style={dynamicStyles.section}>
                <View wrap={false}>
                  <Text style={dynamicStyles.heading}>Experience</Text>
                  {resumeData.workExperience.length > 0 && (
                    <View
                      style={[
                        dynamicStyles.experienceEntry,
                        { marginBottom: 10 },
                      ]}
                      wrap={false}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          lineHeight: lineHeight,
                          // marginBottom: 2,
                          alignItems: "center",
                        }}
                      >
                        <Text style={dynamicStyles.position}>
                          {resumeData.workExperience[0].workposition}
                        </Text>
                        <Text style={dynamicStyles.date}>
                          {formatDate(
                            resumeData.workExperience[0].startYear,
                            selectedDateFormat
                          )}{" "}
                          -{" "}
                          {formatDate(
                            resumeData.workExperience[0].endYear,
                            selectedDateFormat
                          )}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 3,
                          // backgroundColor:"red",
                          lineHeight: lineHeight,
                        }}
                      >
                        <Text style={dynamicStyles.company}>
                          {resumeData.workExperience[0].company}
                        </Text>
                        <Text style={dynamicStyles.cityCountry}>
                          {resumeData.workExperience[0].city}
                        </Text>
                      </View>

                      {(() => {
                        const { firstFew, remaining } = renderDraftContent(
                          resumeData.workExperience[0].description,
                          dynamicStyles
                        );
                        return (
                          <>
                            <View wrap={false}>{firstFew}</View>
                            {remaining && <View wrap>{remaining}</View>}
                          </>
                        );
                      })()}
                    </View>
                  )}
                </View>

                {resumeData.workExperience.slice(1).map((job, jobIndex) => {
                  const { firstFew, remaining } = renderDraftContent(
                    job.description,
                    dynamicStyles,
                    2
                  );
                  const isLastEntry =
                    jobIndex === resumeData.workExperience.slice(1).length - 1;
                  return (
                    <View
                      key={jobIndex}
                      style={[
                        dynamicStyles.experienceEntry,
                        { marginBottom: isLastEntry ? 0 : 10 },
                      ]}
                    >
                      <View wrap={false}>
                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                            lineHeight: lineHeight,
                            // marginBottom: 2,
                          }}
                        >
                          <Text style={dynamicStyles.position}>
                            {job.workposition}
                          </Text>
                          <Text style={dynamicStyles.date}>
                            {formatDate(job.startYear, selectedDateFormat)} -{" "}
                            {formatDate(job.endYear, selectedDateFormat)}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: 3,
                            // backgroundColor:"red",
                            lineHeight: lineHeight,
                          }}
                        >
                          <Text style={dynamicStyles.company}>
                            {job.company}
                          </Text>
                          <Text style={dynamicStyles.cityCountry}>
                            {job.city}
                          </Text>
                        </View>

                        <View wrap={false}>{firstFew}</View>
                      </View>
                      {remaining && <View wrap>{remaining}</View>}
                    </View>
                  );
                })}
              </View>
            )}

          {/* Education */}
          {Array.isArray(resumeData.education) &&
            resumeData.education.length > 0 && (
              <View style={dynamicStyles.section}>
                <View wrap={false}>
                  <Text style={dynamicStyles.heading}>Education</Text>
                  <View
                    style={[
                      dynamicStyles.educationEntry,
                      {
                        marginBottom: resumeData.education.length > 1 ? 10 : 0,
                      },
                    ]}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 2,
                        lineHeight: lineHeight,
                      }}
                    >
                      <Text style={dynamicStyles.qualification}>
                        {resumeData.education[0].qualification} in{" "}
                        {resumeData.education[0].fieldOfStudy}
                      </Text>
                      <Text style={dynamicStyles.date}>
                        {resumeData.education[0].startMonth}{" "}
                        {resumeData.education[0].startYear} -{" "}
                        {resumeData.education[0].endMonth}{" "}
                        {resumeData.education[0].endYear}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                        // marginBottom: 4,
                        lineHeight: lineHeight,
                      }}
                    >
                      <Text style={dynamicStyles.institute}>
                        {resumeData.education[0].institute}
                      </Text>
                      <Text style={dynamicStyles.cityCountry}>
                        {resumeData.education[0].cityCountry}
                      </Text>
                    </View>

                    {resumeData.education[0].honours && (
                      <View>
                        <Text style={dynamicStyles.honours}>
                          - Honours: {resumeData.education[0].honours}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                {resumeData.education.slice(1).map((edu, index) => {
                  const isLastEntry =
                    index === resumeData.education.slice(1).length - 1;
                  return (
                    <View
                      key={index}
                      wrap={false}
                      style={[
                        dynamicStyles.educationEntry,
                        { marginBottom: isLastEntry ? 0 : 10 },
                      ]}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: 2,
                          lineHeight: lineHeight,
                        }}
                      >
                        <Text style={dynamicStyles.qualification}>
                          {edu.qualification} in {edu.fieldOfStudy}
                        </Text>
                        <Text style={dynamicStyles.date}>
                          {edu.startMonth} {edu.startYear} - {edu.endMonth}{" "}
                          {edu.endYear}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          // marginBottom: 4,
                          lineHeight: lineHeight,
                        }}
                      >
                        <Text style={dynamicStyles.institute}>
                          {edu.institute}
                        </Text>
                        <Text style={dynamicStyles.cityCountry}>
                          {edu.cityCountry}
                        </Text>
                      </View>

                      {edu.honours && (
                        <View>
                          <Text style={dynamicStyles.honours}>
                            - Honours: {edu.honours}
                          </Text>
                        </View>
                      )}
                    </View>
                  );
                })}
              </View>
            )}

          {resumeData.awards &&
            resumeData.awards.blocks &&
            resumeData.awards.blocks.some(
              (block) => block.text && block.text.trim() !== ""
            ) && (
              <View style={dynamicStyles.section}>
                {renderDraftContentForAwards(
                  JSON.stringify(resumeData.awards),
                  dynamicStyles,
                  "Key Achievements"
                )}
              </View>
            )}
          {/* Certifications */}
          {resumeData.certifications &&
            !isCertificationContentEmpty(resumeData.certifications) && (
              <View style={dynamicStyles.section} wrap>
                <View wrap={false}>
                  <Text style={dynamicStyles.heading}>Certifications</Text>
                  {(() => {
                    const { firstOne } = renderDraftContentForCertifications(
                      JSON.stringify(resumeData.certifications),
                      dynamicStyles
                    );
                    return firstOne;
                  })()}
                </View>
                {(() => {
                  const { remaining } = renderDraftContentForCertifications(
                    JSON.stringify(resumeData.certifications),
                    dynamicStyles
                  );
                  return remaining && <View wrap>{remaining}</View>;
                })()}
              </View>
            )}

          {/* Projects */}
          {Array.isArray(resumeData.projects) &&
            !isProjectsSectionEmpty(resumeData.projects) && (
              <View style={dynamicStyles.section} wrap>
                <View wrap={false}>
                  <Text style={dynamicStyles.heading}>Projects</Text>
                  {resumeData.projects.length > 0 && (
                    <View
                      style={[
                        dynamicStyles.educationEntry,
                        {
                          marginBottom: resumeData.projects.length > 1 ? 10 : 0,
                        },
                      ]}
                    >
                      <Text style={dynamicStyles.projectsheading}>
                        {resumeData.projects[0].name}
                      </Text>
                      <View>
                        {(() => {
                          const { firstFew, remaining } =
                            renderDraftContentForProjects(
                              resumeData.projects[0].description,
                              dynamicStyles,
                              2
                            );
                          return (
                            <>
                              <View wrap={false}>{firstFew}</View>
                              {remaining && <View wrap>{remaining}</View>}
                            </>
                          );
                        })()}
                      </View>
                    </View>
                  )}
                </View>
                {resumeData.projects.slice(1).map((project, index) => {
                  const isLastEntry =
                    index === resumeData.projects.slice(1).length - 1;
                  const { firstFew, remaining } = renderDraftContentForProjects(
                    project.description,
                    dynamicStyles,
                    2
                  );
                  return (
                    <View
                      key={index}
                      style={[
                        dynamicStyles.educationEntry,
                        { marginBottom: isLastEntry ? 0 : 10 },
                      ]}
                    >
                      <View wrap={false}>
                        <Text style={dynamicStyles.projectsheading}>
                          {project.name}
                        </Text>
                        <View wrap={false}>{firstFew}</View>
                      </View>
                      {remaining && <View wrap>{remaining}</View>}
                    </View>
                  );
                })}
              </View>
            )}

          {/* Moved sections from sidebar to main content */}

          {resumeData.skills &&
            resumeData.skills.blocks &&
            resumeData.skills.blocks.some(
              (block) => block.text && block.text.trim() !== ""
            ) && (
              <View style={dynamicStyles.section}>
                <View wrap={false}>
                  <Text style={dynamicStyles.heading}>Skills</Text>
                  {(() => {
                    const { firstOne } = renderDraftContentForSkills(
                      JSON.stringify(resumeData.skills),
                      dynamicStyles
                    );
                    return firstOne;
                  })()}
                </View>
                {(() => {
                  const { remaining } = renderDraftContentForSkills(
                    JSON.stringify(resumeData.skills),
                    dynamicStyles
                  );
                  return remaining && <View wrap>{remaining}</View>;
                })()}
              </View>
            )}
          {/* Custom Sections */}
          {Array.isArray(resumeData.customSections) &&
            resumeData.customSections.filter(
              (section) => !isCustomSectionEmpty(section)
            ).length > 0 &&
            resumeData.customSections
              .filter((section) => !isCustomSectionEmpty(section))
              .map((section, sectionIndex, filteredSections) => {
                const { firstFew, remaining } = renderDraftContent(
                  section.description,
                  dynamicStyles
                );
                const isLastSection =
                  sectionIndex === filteredSections.length - 1;
                return (
                  <View
                    key={sectionIndex}
                    style={[
                      dynamicStyles.section,
                      { marginBottom: isLastSection ? 20 : 20 },
                    ]}
                    wrap
                  >
                    <View wrap={false}>
                      <Text style={dynamicStyles.heading}>{section.title}</Text>
                      {firstFew}
                    </View>
                    {remaining && <View wrap>{remaining}</View>}
                  </View>
                );
              })}

          {Array.isArray(resumeData.languages) &&
            resumeData.languages.some(
              (lang) =>
                typeof lang.language === "string" && lang.language.trim() !== ""
            ) && (
              <View style={dynamicStyles.section}>
                {renderLanguages(
                  resumeData.languages,
                  dynamicStyles,
                  "Languages"
                )}
              </View>
            )}

          {Array.isArray(hobbies) && hobbies.length > 0 && (
            <View style={dynamicStyles.section} wrap={false}>
              <Text style={dynamicStyles.heading}>Hobbies</Text>
              {renderHobbies(hobbies, dynamicStyles)}
            </View>
          )}

          {(dateOfBirth ||
            nationality ||
            maritalStatus ||
            visaStatus ||
            gender ||
            religion ||
            passport ||
            other) && (
            <View style={dynamicStyles.section} wrap={false}>
              <Text style={dynamicStyles.heading}>Personal Details</Text>
              {renderPersonalDetails(
                {
                  dateOfBirth,
                  nationality,
                  maritalStatus,
                  visaStatus,
                  gender,
                  religion,
                  passport,
                  other,
                },
                dynamicStyles
              )}
            </View>
          )}

          <View style={dynamicStyles.spacer} fixed />
        </View>
      </Page>
    </Document>
  );

  const generatePDFBlob = async () => {
    const blob = await pdf(PdfDocument).toBlob();
    return URL.createObjectURL(blob);
  };

  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    generatePDFBlob().then((url) => setPdfUrl(url));
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [resumeData]);

  return (
    <div
      className="resume-design-resume-overview"
      style={{ border: "none", position: "relative", height: "100vh" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "flex-end",
        }}
      >
        <PDFDownloadLink
          document={PdfDocument}
          fileName="My_Resume.pdf"
          style={{
            textDecoration: "none",
            padding: "10px 16px",
            backgroundColor: "#6d0eb2",
            color: "#fff",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: "bold",
            marginBottom: "10px",
            display: "inline-block",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
            transition: "all 0.3s ease",
          }}
        >
          {({ blob, url, loading, error }) =>
            loading ? "Loading document..." : "Download & Shares"
          }
        </PDFDownloadLink>
      </div>
      <PDFViewer
        style={{
          width: "100%",
          height: "100vh",
          border: "none",
          overflow: "none",
          margin: 0,
          padding: 0,
          backgroundColor: "transparent",
        }}
        showToolbar={false}
      >
        {PdfDocument}
      </PDFViewer>
    </div>
  );
};

export default Three;
