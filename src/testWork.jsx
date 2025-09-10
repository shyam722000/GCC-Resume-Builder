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
// import { registerFonts } from "../../../../components/FONTS/FontConfig";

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
      firstFew: <Text>{error.message}</Text>,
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

    const firstTwoBlocks = filteredBlocks.slice(0, 2);
    const remainingBlocks = filteredBlocks.slice(2);

    const firstTwoElements = firstTwoBlocks.map((block, index) =>
      renderBlock(block, index)
    );

    const remainingElements =
      remainingBlocks.length > 0
        ? remainingBlocks.map((block, index) => renderBlock(block, index + 2))
        : null;

    const firstRow =
      firstTwoElements.length > 0 ? (
        <View key="row-0" style={styles.awardRow} wrap={false}>
          {firstTwoElements[0]}
          {firstTwoElements[1] || <View style={styles.awardItemContainer} />}
        </View>
      ) : null;

    const remainingRows = [];
    if (remainingElements) {
      for (let i = 0; i < remainingElements.length; i += 2) {
        const rowAwards = remainingElements.slice(i, i + 2);
        remainingRows.push(
          <View key={`row-${i / 2 + 1}`} style={styles.awardRow} wrap={false}>
            {rowAwards[0]}
            {rowAwards[1] || <View style={styles.awardItemContainer} />}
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
    return <Text>{error.message}</Text>;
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
      firstOne: <Text>{error.message}</Text>,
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
      firstOne: <Text>{error.message}</Text>,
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
        <Text style={styles.languageProficiency}>({lang.proficiency})</Text>
      </View>
    );
  };

  const validLanguages = languages.filter(
    (lang) => typeof lang.language === "string" && lang.language.trim() !== ""
  );

  if (validLanguages.length === 0) {
    return <Text></Text>;
  }

  // Chunk languages into groups of 4
  const rows = [];
  for (let i = 0; i < validLanguages.length; i += 4) {
    const chunk = validLanguages.slice(i, i + 4);
    rows.push(
      <View key={`row-${i / 4}`} style={styles.languageRow} wrap={false}>
        {chunk.map((lang, idx) => renderLanguageEntry(lang, i + idx))}
        {/* Fill empty spots to keep layout aligned if last row has less than 4 */}
        {Array(4 - chunk.length)
          .fill(null)
          .map((_, fillerIdx) => (
            <View
              key={`filler-${fillerIdx}`}
              style={styles.languageItemContainer}
            />
          ))}
      </View>
    );
  }

  return (
    <>
      {rows.length > 0 && (
        <View wrap={false}>
          <Text style={styles.heading}>{heading}</Text>
          {rows}
        </View>
      )}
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
    { label: "Nationality", value: nationality },
    { label: "Date of Birth", value: dateOfBirth },
    { label: "Marital status", value: maritalStatus },
    { label: "Gender", value: gender },
    { label: "Visa Status", value: visaStatus },
    { label: "Religion", value: religion },
    { label: "Passport", value: passport },
    { label: "Other", value: other },
  ];

  const filteredDetails = details.filter(
    (detail) => detail.value && detail.value.trim() !== ""
  );

  if (filteredDetails.length === 0) return null;

  return (
    <View style={styles.detailsContainer}>
      {filteredDetails.map((detail, index) => (
        <View key={index} style={styles.detailRow}>
          <Text style={styles.label}>{detail.label}</Text>
          <Text style={styles.colon}>:</Text>
          <Text style={styles.value}>{detail.value}</Text>
        </View>
      ))}
    </View>
  );
};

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

const Two = () => {
  const { resumeData } = useContext(ResumeContext);
  const iframeRef = useRef(null);

  const {
    selectedColor = "#394244",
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

  // useEffect(() => {
  //   registerFonts();
  // }, []);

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
      paddingLeft: 40,
      paddingRight: 40,
      lineHeight: 1.5,
      color: "#394244",
      backgroundColor: "white",
      fontFamily: selectedFont,
    },
    spacer: {
      height: 35,
      // backgroundColor:
    },
    section: {
      marginBottom: 18,
      // borderWidth: 1,
    },
    heading: {
      fontSize: 5 + selectedFontSize,
      fontWeight: "600",
      marginBottom: 4,
      paddingBottom: 0,
      lineHeight: lineHeight,
      color: "#515658",
      textTransform:
        capitalizationMode === "uppercase"
          ? "uppercase"
          : capitalizationMode === "capitalize"
          ? "capitalize"
          : "none",
    },
    summary: {
      fontSize: 2 + selectedFontSize,
      lineHeight: lineHeight,
    },
    experienceEntry: {},
    company: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
    },
    position: {
      fontSize: 3 + selectedFontSize,
      color: selectedColor || "#0096FF",
      fontWeight: 400,
      lineHeight: lineHeight,
      marginBottom: 1,
    },
    date: {
      fontSize: 1 + selectedFontSize,
      textAlign: "right",
      lineHeight: lineHeight,
    },
    description: {
      fontSize: 2 + selectedFontSize,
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
      fontSize: 2 + selectedFontSize,
      marginRight: 2,
      lineHeight: lineHeight,
    },
    listNumber: {
      fontSize: 2 + selectedFontSize,
      marginRight: 2,
      lineHeight: lineHeight,
    },
    educationEntry: {
      lineHeight: lineHeight,
    },
    projectsheading: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: 0.1 + lineHeight,
      marginBottom: 5,
    },
    qualification: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
    },
    institute: {
      fontSize: 3 + selectedFontSize,
      color: selectedColor || "#0096FF",
      fontWeight: 400,
      lineHeight: lineHeight,
    },
    cityCountry: {
      fontSize: 1 + selectedFontSize,
      color: "#444",
      lineHeight: lineHeight,
    },
    honours: {
      fontSize: 2 + selectedFontSize,
      lineHeight: lineHeight,
    },
    languageRow: {
      flexDirection: "row",
      lineHeight: lineHeight,
      justifyContent: "space-between",
      // Space between rows
    },
    languageItemContainer: {
      width: "23%",
      // backgroundColor:"red",
      flexDirection: "row",
      alignItems: "center",

      lineHeight: lineHeight,
      // justifyContent: "space-between",
    },
    languageName: {
      fontSize: 2 + selectedFontSize,
      //   width: "25%",
      marginRight: 2,

      lineHeight: lineHeight,
    },
    languageProficiency: {
      fontSize: 2 + selectedFontSize,
      // width: "35%",

      lineHeight: lineHeight,
    },

    languageCircles: {
      flexDirection: "row",
      // width: "40%",
      gap: 2,
      justifyContent: "flex-end",
      lineHeight: lineHeight,
    },
    sidebarText: {
      fontSize: 2 + selectedFontSize,
      color: "#394244",
      lineHeight: lineHeight,
    },

    sidebarBullet: {
      fontSize: 2 + selectedFontSize,
      color: "#394244",
      marginRight: 5,
      lineHeight: lineHeight,
    },
    sidebarListNumber: {
      fontSize: 2 + selectedFontSize,
      color: "#394244",
      marginRight: 5,
      lineHeight: lineHeight,
    },
    listText: {
      fontSize: 10,
      flexShrink: 1,
      lineHeight: 1.4,
      wordBreak: "break-word",
      width: "100%",
    },
    skillText: {
      fontSize: 2 + selectedFontSize,
      marginRight: 6,
      lineHeight: lineHeight,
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
    sidebarDescription: {
      fontSize: 2 + selectedFontSize,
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
      marginBottom: 4,
    },
    awardItemContainer: {
      width: "48%", // Slightly more balanced width to fit two items per row
      flexDirection: "column", // Stack bullet and text vertically if needed
      flexWrap: "wrap", // Allow wrapping
    },
    detailsContainer: {
      // width: '100%',
      lineHeight: lineHeight,
    },
    detailRow: {
      flexDirection: "row",
      marginBottom: 2,
      lineHeight: lineHeight,
    },
    label: {
      // width: '60%',
      lineHeight: lineHeight,
      color: "#394244",
      fontWeight: "500",
      fontSize: 2 + selectedFontSize,
    },
    colon: {
      width: "1%",
      lineHeight: lineHeight,
      fontSize: 2 + selectedFontSize,
    },
    value: {
      // width: '55%',
      lineHeight: lineHeight,
      fontSize: 2 + selectedFontSize,
    },
  });

  const PdfDocument = (
    <Document>
      <Page size="A4" style={dynamicStyles.page} wrap>
        {/* Main content now takes full width */}
        <View style={dynamicStyles.mainContent} wrap>
          <View style={dynamicStyles.spacer} fixed />
          <Text
            style={{
              fontSize: 28,
              fontWeight: 700,
              lineHeight: 1,
              marginBottom: 7,
              fontFamily: selectedFont,
            }}
          >
            {resumeData.firstName} {resumeData.lastName}
          </Text>
          <Text
            style={{
              fontSize: 5 + selectedFontSize,
              color: selectedColor || "#0096FF",
              marginBottom: 8,
              lineHeight: 1,
              fontWeight: 400,
              textTransform:
                capitalizationMode === "uppercase"
                  ? "uppercase"
                  : capitalizationMode === "capitalize"
                  ? "capitalize"
                  : "none",
            }}
          >
            {resumeData.jobTitle}
          </Text>
          <View
            style={{
              flexDirection: "row",
              // alignItems: "center",
              flexWrap: "wrap",
              marginBottom: 15,
              lineHeight: 0.1 + lineHeight,
              gap: 3,
            }}
          >
            {typeof resumeData.phone === "string" &&
            resumeData.phone.trim() !== "" ? (
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  flexWrap: "wrap",
                  // backgroundColor:"red",
                  marginBottom: 0,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    marginRight: 6,
                    alignItems: "center",
                    // gap: 2,
                    lineHeight: lineHeight,
                  }}
                >
                  {renderIcon(
                    <Svg
                      viewBox="0 0 24 24"
                      width={4 + selectedFontSize}
                      height={1 + selectedFontSize}
                      style={{ marginRight: 2, lineHeight: 0.1 + lineHeight }}
                    >
                      <Path
                        d="M21.384,17.752a2.108,2.108,0,0,1-.522,3.359,7.543,7.543,0,0,1-5.476.642C10.5,20.523,3.477,13.5,2.247,8.614a7.543,7.543,0,0,1,.642-5.476,2.108,2.108,0,0,1,3.359-.522L8.333,4.7a2.094,2.094,0,0,1,.445,2.328A3.877,3.877,0,0,1,8,8.2c-2.384,2.384,5.417,10.185,7.8,7.8a3.877,3.877,0,0,1,1.173-.781,2.092,2.092,0,0,1,2.328.445Z"
                        fill="#515658"
                      />
                    </Svg>
                  )}
                  <Text
                    style={{
                      fontSize: 2 + selectedFontSize,
                      color: "#515658",
                      lineHeight: lineHeight,
                    }}
                  >
                    {resumeData.phone}
                  </Text>
                </View>
              </View>
            ) : null}

            {typeof resumeData.email === "string" &&
            resumeData.email.trim() !== "" ? (
              <View
                style={{
                  flexDirection: "row",
                  marginRight: 6,
                  // gap: 2,
                  alignItems: "center",

                  lineHeight: 0.1 + lineHeight,
                }}
              >
                {renderIcon(
                  <Svg
                    viewBox="0 0 512 512"
                    width={4 + selectedFontSize}
                    height={1 + selectedFontSize}
                    style={{ marginRight: 2, lineHeight: 0.1 + lineHeight }}
                  >
                    <Path
                      d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"
                      fill="#515658"
                    />
                  </Svg>
                )}
                <Text
                  style={{
                    fontSize: 2 + selectedFontSize,
                    color: "#515658",
                    lineHeight: lineHeight,
                  }}
                >
                  {resumeData.email}
                </Text>
              </View>
            ) : null}

            {(typeof resumeData.city === "string" &&
              resumeData.city.trim() !== "") ||
            (typeof resumeData.country === "string" &&
              resumeData.country.trim() !== "") ? (
              <View
                style={{
                  flexDirection: "row",
                  marginRight: 6,
                  alignItems: "center",
                  // gap: 2,
                  lineHeight: 0.1 + lineHeight,
                }}
              >
                {renderIcon(
                  <Svg
                    viewBox="0 0 384 512"
                    width={4 + selectedFontSize}
                    height={1 + selectedFontSize}
                    style={{ marginRight: 2, lineHeight: 0.1 + lineHeight }}
                  >
                    <Path
                      d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
                      fill="#515658"
                    />
                  </Svg>
                )}
                <Text
                  style={{
                    fontSize: 2 + selectedFontSize,
                    color: "#515658",
                    lineHeight: lineHeight,
                  }}
                >
                  {(resumeData.city || "") +
                    (resumeData.city && resumeData.country ? ", " : "") +
                    (resumeData.country || "")}
                </Text>
              </View>
            ) : null}

            {typeof resumeData.linkedin === "string" &&
              resumeData.linkedin.trim() !== "" && (
                <View
                  style={{
                    flexDirection: "row",
                    marginRight: 6,
                    alignItems: "center",
                    justifyContent: "center",
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  {renderIcon(
                    <Svg
                      viewBox="0 0 512 512"
                      width={4 + selectedFontSize}
                      height={1 + selectedFontSize}
                      style={{ marginRight: 2, lineHeight: 0.1 + lineHeight }}
                    >
                      <G transform="translate(0,512) scale(0.1,-0.1)">
                        <Path
                          d="M572 5109 c-279 -47 -519 -292 -562 -575 -7 -47 -10 -687 -8 -2019
                          l3 -1950 28 -80 c79 -223 229 -373 452 -452 l80 -28 1995 0 1995 0 80 28
                          c231 82 390 248 462 482 17 57 18 148 18 2050 l0 1990 -28 80 c-79 223 -229
                          373 -452 452 l-80 28 -1965 1 c-1109 1 -1988 -2 -2018 -7z m943 -964 c127
                          -34 230 -120 288 -242 40 -86 49 -207 22 -299 -54 -186 -223 -314 -412 -314
                          -174 0 -327 95 -398 247 -157 331 146 700 500 608z m1962 -1016 c349 -39 558
                          -239 632 -605 34 -168 41 -319 41 -918 l0 -578 -34 -34 -34 -34 -274 0
                          c-254 0 -275 1 -305 20 -18 11 -35 30 -38 42 -2 13 -6 286 -8 608 -3 516 -5
                          592 -20 645 -27 94 -64 161 -113 204 -60 53 -118 71 -224 71 -77 0 -94 -4
                          -148 -30 -73 -37 -125 -92 -163 -174 -63 -136 -62 -127 -68 -758 l-6 -577
                          -23 -23 c-22 -23 -27 -23 -292 -26 -296 -3 -316 0 -339 55 -8 21 -11 289 -9
                          1031 l3 1004 28 24 28 24 275 0 c169 0 283 -4 294 -10 33 -18 44 -51 50 -148
                          l5 -93 39 50 c135 178 399 264 703 230z m-1767 -57 c19 -19 30 -43 35 -73
                          3 -24 5 -476 3 -1004 -3 -905 -4 -962 -21 -986 -32 -47 -54 -50 -335 -47
                          l-262 3 -27 28 -28 27 -3 993 c-1 545 0 1003 3 1015 3 13 18 35 32 48 l26 24
                          274 0 275 0 28 -28z"
                          fill="#515658"
                        />
                      </G>
                    </Svg>
                  )}
                  <Text
                    style={{
                      fontSize: 2 + selectedFontSize,
                      color: "#515658",
                      lineHeight: lineHeight,
                    }}
                  >
                    {resumeData.linkedin.replace(/^https?:\/\//, "")}
                  </Text>
                </View>
              )}

            {typeof resumeData.website === "string" &&
              resumeData.website.trim() !== "" && (
                <View
                  style={{
                    flexDirection: "row",
                    marginRight: 6,
                    alignItems: "center",
                    // gap: 2,
                    lineHeight: 0.1 + lineHeight,
                  }}
                >
                  {renderIcon(
                    <Svg
                      viewBox="0 0 512 512"
                      width={4 + selectedFontSize}
                      height={1 + selectedFontSize}
                      style={{ marginRight: 2, lineHeight: 0.1 + lineHeight }}
                    >
                      <Path
                        d="M352 256c0 22.2-1.2 43.6-3.3 64l-185.3 0c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64l185.3 0c2.2 20.4 3.3 41.8 3.3 64zm28.8-64l123.1 0c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64l-123.1 0c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32l-116.7 0c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0l-176.6 0c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0L18.6 160C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192l123.1 0c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64L8.1 320C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6l176.6 0c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352l116.7 0zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6l116.7 0z"
                        fill="#515658"
                      />
                    </Svg>
                  )}
                  <Text
                    style={{
                      fontSize: 2 + selectedFontSize,
                      color: "#515658",
                      lineHeight: lineHeight,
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
                        { marginBottom: 8 },
                      ]}
                      wrap={false}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          lineHeight: lineHeight,
                          marginBottom: 2,
                          // backgroundColor:"red",
                        }}
                      >
                        <Text style={dynamicStyles.company}>
                          {resumeData.workExperience[0].company}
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
                        <Text style={dynamicStyles.position}>
                          {resumeData.workExperience[0].workposition}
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
                        { marginBottom: isLastEntry ? 0 : 8 },
                      ]}
                    >
                      <View wrap={false}>
                        <View
                          style={{
                            flexDirection: "row",
                            justifyContent: "space-between",
                            lineHeight: lineHeight,
                            alignItems: "center",
                            marginBottom: 2,
                          }}
                        >
                          <Text style={dynamicStyles.company}>
                            {job.company}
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
                          <Text style={dynamicStyles.position}>
                            {job.workposition}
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
                        marginBottom: 2,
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
                          marginBottom: 2,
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
                          marginBottom: resumeData.projects.length > 1 ? 8 : 0,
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
                        { marginBottom: isLastEntry ? 0 : 8 },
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

export default Twdo;
