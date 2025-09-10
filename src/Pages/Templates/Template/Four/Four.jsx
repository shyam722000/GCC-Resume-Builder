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
  Image,
  G,
  Circle,
} from "@react-pdf/renderer";

import { ResumeContext } from "../../../../context/ResumeContext";
import { format, isValid, parseISO } from "date-fns";
import { convertFromRaw } from "draft-js";

const htmlToPlainText = (html) => {
  if (!html || html === "null") return "";
  return html
    .replace(/&nbsp;/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/ {3,}/g, "  ")
    .replace(/[\t\r\n]+/g, " ")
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
          <View
            key={blockIndex}
            style={[styles.listItemContainer, { minHeight: 10 }]}
            wrap={false}
          >
            {bullet}
            <Text
              style={[styles.paragraphText, { lineHeight: styles.lineHeight }]}
            >
              {renderStyledTextSegments(text, styleRanges, styles)}
            </Text>
          </View>
        );
      }

      orderedListCounter = 0;
      return (
        <View key={blockIndex} wrap={false}>
          <Text
            style={[styles.paragraphText, { lineHeight: styles.lineHeight }]}
          >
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
      console.error("Invalid Draft.js content structure:", parsedContent);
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
          <View key={blockIndex} style={styles.listItemContainer} wrap={false}>
            {bullet}
            <Text style={styles.paragraphText}>
              {renderStyledTextSegmentsForAwards(text, styleRanges, styles)}
            </Text>
          </View>
        );
      }

      orderedListCounter = 0;
      return (
        <View key={blockIndex} wrap={false}>
          <Text style={styles.paragraphText}>
            {renderStyledTextSegmentsForAwards(text, styleRanges, styles)}
          </Text>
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
    console.error(
      "Error rendering Draft.js content for Awards:",
      error,
      "Raw description:",
      description
    );
    return <Text> {error.message}</Text>;
  }
};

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
      firstOne: <Text> {error.message}</Text>,
      remaining: null,
    };
  }
};

const isCertificationContentEmpty = (certifications) => {
  if (!certifications || !Array.isArray(certifications.blocks)) return true;
  return certifications.blocks.every(
    (block) => !block.text || block.text.trim() === ""
  );
};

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
    const contentState = convertFromRaw(parsedContent);
    const blocks = contentState.getBlocksAsArray();

    const filteredBlocks = blocks.filter((block) => block.getText().trim());

    if (filteredBlocks.length === 0) {
      return {
        firstOne: <Text></Text>,
        remaining: null,
      };
    }

    const skillItems = filteredBlocks.map((block, blockIndex) => {
      const text = block.getText().trim();
      const styleRanges =
        parsedContent.blocks[blockIndex].inlineStyleRanges || [];

      return (
        <View
          key={blockIndex}
          style={{
            flexDirection: "row",
            marginRight: 1,
            borderBottom: "0.5px solid #6f7070",
            paddingBottom: 0,
          }}
          wrap={false}
        >
          {renderStyledTextSegmentsForAwards(text, styleRanges, styles)}
        </View>
      );
    });

    return {
      firstOne: (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
          {skillItems}
        </View>
      ),
      remaining: null,
    };
  } catch (error) {
    console.error("Error rendering Draft.js content for Skills:", error);
    return {
      firstOne: <Text> {error.message}</Text>,
      remaining: null,
    };
  }
};

const proficiencyLevels = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Fluent: 4,
  Native: 5,
};

const renderLanguages = (languages, styles, primaryColor = "#0096FF") => {
  if (!languages || languages.length === 0) {
    return <Text></Text>;
  }

  const renderLanguageEntry = (lang, index) => {
    const filledCircles = proficiencyLevels[lang.proficiency] || 0;
    return (
      <View key={index} style={styles.languageRow} wrap={false}>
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
                fill={
                  circleIndex < filledCircles
                    ? primaryColor || "#0096FF"
                    : "#c9c9c8"
                }
                strokeWidth={1}
              />
            ))}
          </Svg>
        </View>
      </View>
    );
  };

  return languages.map((lang, index) => renderLanguageEntry(lang, index));
};

const renderHobbies = (hobbies, styles) => {
  if (!hobbies || hobbies.length === 0) {
    return <Text></Text>;
  }

  return hobbies.map((hobby, index) => (
    <View key={index} style={styles.listItemContainer} wrap={false}>
      <Text style={styles.sidebarBullet}>•</Text>
      <Text style={styles.sidebarText}>{hobby}</Text>
    </View>
  ));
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
  ].filter((d) => d.value && d.value.trim() !== "");

  if (details.length === 0) return null;

  // Split into two columns
  const half = Math.ceil(details.length / 2);
  const leftColumn = details.slice(0, half);
  const rightColumn = details.slice(half);

  return (
    <View style={styles.detailsContainer}>
      <View style={styles.column}>
        {leftColumn.map((detail, index) => (
          <View key={index} style={styles.detailBlock}>
            <Text style={styles.detailLabel}>{detail.label}</Text>
            <Text style={styles.detailValue}>{detail.value}</Text>
          </View>
        ))}
      </View>
      <View style={styles.column}>
        {rightColumn.map((detail, index) => (
          <View key={index} style={styles.detailBlock}>
            <Text style={styles.detailLabel}>{detail.label}</Text>
            <Text style={styles.detailValue}>{detail.value}</Text>
          </View>
        ))}
      </View>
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

import ArialRegular from "../../../../components/FONTS/arial/ARIALRegular.ttf";
import ArialBold from "../../../../components/FONTS/arial/ARIALBold.ttf";
import ArialItalic from "../../../../components/FONTS/arial/ARIALItalic.ttf";
import ArialBoldItalic from "../../../../components/FONTS/arial/ARIALBoldItalic.ttf";

import RobotoBold from "../../../../components/FONTS/Roboto/Roboto_Bold.ttf";
import RobotoItalic from "../../../../components/FONTS/Roboto/Roboto-Italic.ttf";
import RobotoBoldItalic from "../../../../components/FONTS/Roboto/Roboto-BoldItalic.ttf";
import RobotoRegular from "../../../../components/FONTS/Roboto/Roboto-Regular.ttf";

import PoppinsRegular from "../../../../components/FONTS/Poppins/Poppins-Regular.ttf";
import PoppinsBold from "../../../../components/FONTS/Poppins/Poppins-Bold.ttf";
import PoppinsItalic from "../../../../components/FONTS/Poppins/Poppins-Italic.ttf";
import PoppinsBoldItalic from "../../../../components/FONTS/Poppins/Poppins-BoldItalic.ttf";

import TimesNewRomanRegular from "../../../../components/FONTS/TimesNewRoman/timesnewromanRegular.ttf";
import TimesNewRomanBold from "../../../../components/FONTS/TimesNewRoman/timesnewromanbold.ttf";
import TimesNewRomanItalic from "../../../../components/FONTS/TimesNewRoman/timesnewromanitalic.ttf";
import TimesNewRomanBoldItalic from "../../../../components/FONTS/TimesNewRoman/TimesNewRomanbolditalic.ttf";

import GeorgiaRegular from "../../../../components/FONTS/georgia/georgia.ttf";
import GeorgiaBold from "../../../../components/FONTS/georgia/georgiab.ttf";
import GeorgiaItalic from "../../../../components/FONTS/georgia/georgiai.ttf";
import GeorgiaBoldItalic from "../../../../components/FONTS/georgia/georgiaz.ttf";

import VerdanaRegular from "../../../../components/FONTS/Verdana/verdanaRegular.ttf";
import VerdanaBold from "../../../../components/FONTS/Verdana/verdana-bold.ttf";
import VerdanaItalic from "../../../../components/FONTS/Verdana/VERDANAItalic.ttf";
import VerdanaBoldItalic from "../../../../components/FONTS/Verdana/verdana-bold-italic.ttf";

import RubikRegular from "../../../../components/FONTS/rubik/Rubik-Regular.ttf";
import RubikBold from "../../../../components/FONTS/rubik/Rubik-Bold.ttf";
import RubikItalic from "../../../../components/FONTS/rubik/Rubik-Italic.ttf";
import RubikBoldItalic from "../../../../components/FONTS/rubik/Rubik-BoldItalic.ttf";

import VolkhovRegular from "../../../../components/FONTS/volkhov/Volkhov-Regular.ttf";
import VolkhovBold from "../../../../components/FONTS/volkhov/Volkhov-Bold.ttf";
import VolkhovItalic from "../../../../components/FONTS/volkhov/Volkhov-Italic.ttf";
import VolkhovBoldItalic from "../../../../components/FONTS/volkhov/Volkhov-BoldItalic.ttf";

import Exo2Regular from "../../../../components/FONTS/exo/Exo2-Regular.ttf";
import Exo2Bold from "../../../../components/FONTS/exo/Exo2-Bold.ttf";
import Exo2Italic from "../../../../components/FONTS/exo/Exo2-Italic.ttf";
import Exo2BoldItalic from "../../../../components/FONTS/exo/Exo2-BoldItalic.ttf";

import MontserratRegular from "../../../../components/FONTS/Montserrat/Montserrat-Regular.ttf";
import MontserratBold from "../../../../components/FONTS/Montserrat/Montserrat-Bold.ttf";
import MontserratItalic from "../../../../components/FONTS/Montserrat/Montserrat-Italic.ttf";
import MontserratBoldItalic from "../../../../components/FONTS/Montserrat/Montserrat-BoldItalic.ttf";

import CalibriRegular from "../../../../components/FONTS/calibri/calibri-regular.ttf";
import CalibriBold from "../../../../components/FONTS/calibri/calibri-bold.ttf";
import CalibriItalic from "../../../../components/FONTS/calibri/calibri-italic.ttf";
import CalibriBoldItalic from "../../../../components/FONTS/calibri/calibri-bold-italic.ttf";

import TahomaRegular from "../../../../components/FONTS/Tahoma/TahomaRegular.ttf";
import TahomaBold from "../../../../components/FONTS/Tahoma/tahomabold.ttf";
import TahomaItalic from "../../../../components/FONTS/Tahoma/tahomaitalic.ttf";
import TahomaBoldItalic from "../../../../components/FONTS/Tahoma/tahomabolditalic.ttf";

import GaramondRegular from "../../../../components/FONTS/Garamond/GaramondRegular.ttf";
import GaramondBold from "../../../../components/FONTS/Garamond/GaramondBold.ttf";
import GaramondItalic from "../../../../components/FONTS/Garamond/GaramondItalic.otf";
import GaramondBoldItalic from "../../../../components/FONTS/Garamond/GaramondBoldItalic.ttf";

import GillSansRegular from "../../../../components/FONTS/Gill-sans/GillSans.otf";
import GillSansBold from "../../../../components/FONTS/Gill-sans/GillSansBold.otf";
import GillSansItalic from "../../../../components/FONTS/Gill-sans/GillSansItalic.otf";
import GillSansBoldItalic from "../../../../components/FONTS/Gill-sans/GillSansBoldItalic.otf";

Font.register({
  family: "GillSans",
  fonts: [
    { src: GillSansRegular },
    { src: GillSansBold, fontWeight: 700 },
    { src: GillSansItalic, fontStyle: "italic" },
    { src: GillSansBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Garamond",
  fonts: [
    { src: GaramondRegular },
    { src: GaramondBold, fontWeight: 700 },
    { src: GaramondItalic, fontStyle: "italic" },
    { src: GaramondBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Tahoma",
  fonts: [
    { src: TahomaRegular },
    { src: TahomaBold, fontWeight: 700 },
    { src: TahomaItalic, fontStyle: "italic" },
    { src: TahomaBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Calibri",
  fonts: [
    { src: CalibriRegular },
    { src: CalibriBold, fontWeight: 700 },
    { src: CalibriItalic, fontStyle: "italic" },
    { src: CalibriBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Montserrat",
  fonts: [
    { src: MontserratRegular },
    { src: MontserratBold, fontWeight: 700 },
    { src: MontserratItalic, fontStyle: "italic" },
    { src: MontserratBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Exo2",
  fonts: [
    { src: Exo2Regular },
    { src: Exo2Bold, fontWeight: 700 },
    { src: Exo2Italic, fontStyle: "italic" },
    { src: Exo2BoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Volkhov",
  fonts: [
    { src: VolkhovRegular },
    { src: VolkhovBold, fontWeight: 700 },
    { src: VolkhovItalic, fontStyle: "italic" },
    { src: VolkhovBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Rubik",
  fonts: [
    { src: RubikRegular },
    { src: RubikBold, fontWeight: 700 },
    { src: RubikItalic, fontStyle: "italic" },
    { src: RubikBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Verdana",
  fonts: [
    { src: VerdanaRegular },
    { src: VerdanaBold, fontWeight: 700 },
    { src: VerdanaItalic, fontStyle: "italic" },
    { src: VerdanaBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Georgia",
  fonts: [
    { src: GeorgiaRegular },
    { src: GeorgiaBold, fontWeight: 700 },
    { src: GeorgiaItalic, fontStyle: "italic" },
    { src: GeorgiaBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "TimesNewRoman",
  fonts: [
    { src: TimesNewRomanRegular },
    { src: TimesNewRomanBold, fontWeight: 700 },
    { src: TimesNewRomanItalic, fontStyle: "italic" },
    { src: TimesNewRomanBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Arial",
  fonts: [
    { src: ArialRegular },
    { src: ArialBold, fontWeight: 700 },
    { src: ArialItalic, fontStyle: "italic" },
    { src: ArialBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Roboto",
  fonts: [
    { src: RobotoRegular },
    { src: RobotoBold, fontWeight: 700 },
    { src: RobotoItalic, fontStyle: "italic" },
    { src: RobotoBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

Font.register({
  family: "Poppins",
  fonts: [
    { src: PoppinsRegular },
    { src: PoppinsBold, fontWeight: 700 },
    { src: PoppinsItalic, fontStyle: "italic" },
    { src: PoppinsBoldItalic, fontWeight: 700, fontStyle: "italic" },
  ],
});

const Four = () => {
  const { resumeData } = useContext(ResumeContext);
  const iframeRef = useRef(null);
  const [profileImageBase64, setProfileImageBase64] = useState(null);

  const {
    primaryColor = "#394244",
    capitalizationMode = "none",
    selectedFont = "Roboto",
    selectedFontSize,
    selectedSubheadingFontSize,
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

  const effectiveLineHeight = Math.max(lineHeight || 1.2, 1.2);

  const convertBlobToBase64 = async (blobUrl) => {
    try {
      const response = await fetch(blobUrl);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      return new Promise((resolve) => {
        reader.onloadend = () => {
          resolve(reader.result);
        };
      });
    } catch (error) {
      console.error("Error converting Blob URL to base64:", error);
      return null;
    }
  };

  useEffect(() => {
    if (resumeData.profileImg) {
      convertBlobToBase64(resumeData.profileImg).then((base64) => {
        setProfileImageBase64(base64);
      });
    }
  }, [resumeData.profileImg]);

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

  const dynamicStyles = StyleSheet.create({
    page: {
      flexDirection: "column",
      width: "100%",
      size: "A4",
      position: "relative",
    },
    headerSection: {
      width: "100%",
      paddingLeft: 40,
      paddingRight: 35,
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: "15px",
    },
    headerLeft: {
      width: "66%",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "center",
    },
    headerRight: {
      width: "36%",
      flexDirection: "column",
      alignItems: "flex-end",
      paddingRight: 0,
    },
    contentWrapper: {
      flexDirection: "row",
      width: "100%",
    },
    mainContent: {
      width: "66%",
      paddingLeft: 35,
      paddingRight: 15,
      lineHeight: effectiveLineHeight,
      color: "#394244",
      backgroundColor: "white",
      fontFamily: selectedFont,
    },
    sidebar: {
      width: "34%",
      paddingLeft: 15,
      paddingRight: 35,
      lineHeight: effectiveLineHeight,
      color: "#394244",
      backgroundColor: "white",
      fontFamily: selectedFont,
    },
    spacer: {
      height: 35,
    },
    section: {
      marginBottom: 20,
      // borderWidth:1,
    },
    heading: {
      fontSize: 3 + selectedFontSize,
      fontWeight: "500",
      marginBottom: 6,
      paddingBottom: 0,
      lineHeight: effectiveLineHeight,
      color: "#6f7070",
      borderBottomWidth: 1,
      borderBottomColor: "#6f7070",
      textTransform:
        capitalizationMode === "uppercase"
          ? "uppercase"
          : capitalizationMode === "capitalize"
          ? "capitalize"
          : "none",
    },
    summary: {
      fontSize: 1 + selectedFontSize,
      lineHeight: effectiveLineHeight,
      // paddingRight: 8,
      // paddingBottom: 8,
      fontFamily: selectedFont,
      flexWrap: "wrap",
      flexShrink: 1,
      wordBreak: "break-word",
    },
    experienceEntry: {
      marginBottom: 12,
    },
    company: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 500,
      color: primaryColor || "#0096FF",
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    position: {
      fontSize: 4 + selectedFontSize,
      fontWeight: 500,
      lineHeight: effectiveLineHeight,
      marginBottom: 4,
      fontFamily: selectedFont,
    },
    date: {
      fontSize: 1 + selectedFontSize,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    description: {
      fontSize: 1 + selectedFontSize,
      marginBottom: 0,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    listText: {
      fontSize: 1 + selectedFontSize,
      lineHeight: effectiveLineHeight,
      wordBreak: "break-word",
      width: "100%",
      fontFamily: selectedFont,
    },
    paragraph: {
      fontSize: 1 + selectedFontSize,
      wordBreak: "break-word",
      width: "100%",
      fontFamily: selectedFont,
    },
    paragraphText: {
      fontSize: 1 + selectedFontSize,
      lineHeight: effectiveLineHeight,
      width: "100%",
      wordBreak: "break-word",
      fontFamily: selectedFont,
    },
    listItemContainer: {
      flexDirection: "row",
      alignItems: "flex-start",
      width: "100%",
      marginBottom: 2,
      gap: 2,
      lineHeight: effectiveLineHeight,
      minHeight: 10,
    },
    listBullet: {
      fontSize: 1 + selectedFontSize,
      marginRight: 2,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    listNumber: {
      fontSize: 1 + selectedFontSize,
      marginRight: 2,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    projectsheading: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: effectiveLineHeight,
      marginBottom: 4,
      fontFamily: selectedFont,
    },
    educationEntry: {
      lineHeight: effectiveLineHeight,
    },
    qualification: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    institute: {
      fontSize: 3 + selectedFontSize,
      color: primaryColor || "#0096FF",
      fontWeight: 400,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    cityCountry: {
      fontSize: 1 + selectedFontSize,
      color: "#444",
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    honours: {
      fontSize: 1 + selectedFontSize,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    languageRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      lineHeight: effectiveLineHeight,
    },
    languageName: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    languageProficiency: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      marginRight: 2,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    languageCircles: {
      flexDirection: "row",
      width: "80%",
      justifyContent: "flex-end",
      lineHeight: effectiveLineHeight,
    },
    sidebarText: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    sidebarBullet: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      marginRight: 5,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    sidebarListNumber: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      marginRight: 5,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    sidebarDescription: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      marginTop: 0,
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
    awardRow: {
      flexDirection: "column",
    },
    awardItemContainer: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: 2,
      gap: 2,
    },
    detailsContainer: {
      flexDirection: "row",
      flexWrap: "wrap",
      lineHeight: effectiveLineHeight,
      justifyContent: "space-between",
    },
    detailBlock: {
      width: "48%",
      marginBottom: 5,
      lineHeight: effectiveLineHeight,
    },
    detailLabel: {
      fontWeight: "bold",
      color: primaryColor || "#00AEEF",
      lineHeight: effectiveLineHeight,
      fontSize: 1 + selectedFontSize,
      fontFamily: selectedFont,
    },
    detailValue: {
      fontSize: 1 + selectedFontSize,
      color: "#000",
      lineHeight: effectiveLineHeight,
      fontFamily: selectedFont,
    },
  });

  const PdfDocument = (
    <Document>
      <Page size="A4" style={dynamicStyles.page} wrap>
        <View style={dynamicStyles.spacer} fixed />
        <View style={dynamicStyles.headerSection} wrap={false}>
          <View style={dynamicStyles.headerLeft}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: 700,
                lineHeight: 1,
                marginBottom: 4,
                fontFamily: selectedFont,
              }}
            >
              {resumeData.firstName} {resumeData.lastName}
            </Text>
            <Text
              style={{
                fontSize: 4 + selectedFontSize,
                color: primaryColor || "#0096FF",
                marginBottom: 8,
                fontWeight: 400,
                textAlign: "left",
                lineHeight: 1.2,
                fontFamily: selectedFont,
              }}
            >
              {resumeData.jobTitle}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "flex-start",
                justifyContent: "flex-start",
                flexWrap: "wrap",
                marginBottom: 12,
                paddingRight: 25,
                lineHeight: effectiveLineHeight,
                fontFamily: selectedFont,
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
                    marginRight: 6,
                    lineHeight: effectiveLineHeight,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      gap: 1,
                      lineHeight: effectiveLineHeight,
                    }}
                  >
                    {renderIcon(
                      <Svg
                        viewBox="0 0 24 24"
                        width={4 + selectedFontSize}
                        height={1 + selectedFontSize}
                        style={{
                          marginRight: 2,
                          lineHeight: effectiveLineHeight,
                        }}
                      >
                        <Path
                          d="M21.384,17.752a2.108,2.108,0,0,1-.522,3.359,7.543,7.543,0,0,1-5.476.642C10.5,20.523,3.477,13.5,2.247,8.614a7.543,7.543,0,0,1,.642-5.476,2.108,2.108,0,0,1,3.359-.522L8.333,4.7a2.094,2.094,0,0,1,.445,2.328A3.877,3.877,0,0,1,8,8.2c-2.384,2.384,5.417,10.185,7.8,7.8a3.877,3.877,0,0,1,1.173-.781,2.092,2.092,0,0,1,2.328.445Z"
                          fill="#515658"
                        />
                      </Svg>
                    )}
                    <Text
                      style={{
                        fontSize: 1 + selectedFontSize,
                        color: "#515658",
                        lineHeight: effectiveLineHeight,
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
                    gap: 1,
                    lineHeight: effectiveLineHeight,
                  }}
                >
                  {renderIcon(
                    <Svg
                      viewBox="0 0 512 512"
                      width={4 + selectedFontSize}
                      height={1 + selectedFontSize}
                      style={{
                        marginRight: 2,
                        lineHeight: effectiveLineHeight,
                      }}
                    >
                      <Path
                        d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"
                        fill="#515658"
                      />
                    </Svg>
                  )}
                  <Text
                    style={{
                      fontSize: 1 + selectedFontSize,
                      color: "#515658",
                      lineHeight: effectiveLineHeight,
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
                    gap: 1,
                    lineHeight: effectiveLineHeight,
                  }}
                >
                  {renderIcon(
                    <Svg
                      viewBox="0 0 384 512"
                      width={4 + selectedFontSize}
                      height={1 + selectedFontSize}
                      style={{
                        marginRight: 2,
                        lineHeight: effectiveLineHeight,
                      }}
                    >
                      <Path
                        d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
                        fill="#515658"
                      />
                    </Svg>
                  )}
                  <Text
                    style={{
                      fontSize: 1 + selectedFontSize,
                      color: "#515658",
                      lineHeight: effectiveLineHeight,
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
                      gap: 1,
                      lineHeight: effectiveLineHeight,
                    }}
                  >
                    {renderIcon(
                      <Svg
                        viewBox="0 0 512 512"
                        width={5 + selectedFontSize}
                        height={2 + selectedFontSize}
                        style={{
                          marginRight: 2,
                          lineHeight: effectiveLineHeight,
                        }}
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
                        fontSize: 1 + selectedFontSize,
                        color: "#515658",
                        lineHeight: effectiveLineHeight,
                      }}
                      href={resumeData.linkedin}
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
                      gap: 1,
                      lineHeight: effectiveLineHeight,
                    }}
                  >
                    {renderIcon(
                      <Svg
                        viewBox="0 0 512 512"
                        width={4 + selectedFontSize}
                        height={1 + selectedFontSize}
                        style={{
                          marginRight: 2,
                          lineHeight: effectiveLineHeight,
                        }}
                      >
                        <Path
                          d="M352 256c0 22.2-1.2 43.6-3.3 64l-185.3 0c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64l185.3 0c2.2 20.4 3.3 41.8 3.3 64zm28.8-64l123.1 0c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64l-123.1 0c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32l-116.7 0c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0l-176.6 0c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0L18.6 160C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192l123.1 0c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64L8.1 320C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6l176.6 0c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352l116.7 0zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6l116.7 0z"
                          fill="#515658"
                        />
                      </Svg>
                    )}
                    <Text
                      style={{
                        fontSize: 1 + selectedFontSize,
                        color: "#515658",
                        lineHeight: effectiveLineHeight,
                      }}
                      href={resumeData.website}
                    >
                      {resumeData.website.replace(/^https?:\/\//, "")}
                    </Text>
                  </View>
                )}
            </View>
          </View>
          <View style={dynamicStyles.headerRight}>
            {profileImageBase64 && (
              <Image
                source={{ uri: profileImageBase64 }}
                style={{
                  width: 70,
                  height: 70,
                  borderRadius: 45,
                  objectFit: "cover",
                  maxWidth: 110,
                  maxHeight: 110,
                }}
              />
            )}
          </View>
        </View>

        <View style={dynamicStyles.contentWrapper} wrap>
          <View style={dynamicStyles.mainContent} wrap>
            {/* experience */}
            {Array.isArray(resumeData.workExperience) &&
              resumeData.workExperience.length > 0 && (
                <View style={dynamicStyles.section}>
                  <View wrap={false}>
                    <Text style={dynamicStyles.heading}>Experience</Text>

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
                          alignItems: "center",
                          flexWrap: "wrap",
                          lineHeight: lineHeight,
                        }}
                      >
                        <Text style={dynamicStyles.position}>
                          {resumeData.workExperience[0].workposition}
                        </Text>
                      </View>

                      <View
                        style={{
                          flexDirection: "row",
                          flexWrap: "wrap",
                          alignItems: "flex-start",
                          alignContent: "center",
                          justifyContent: "space-between",
                          lineHeight: lineHeight,
                          // backgroundColor:"red",
                          marginBottom: 4,
                        }}
                      >
                        <Text
                          style={[
                            dynamicStyles.company,
                            { flexShrink: 1, marginRight: 10 },
                          ]}
                        >
                          {resumeData.workExperience[0].company}
                        </Text>
                        <View
                          style={{
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            // backgroundColor:"red",
                            marginBottom: 4,
                            lineHeight: lineHeight,
                          }}
                        >
                          {/* SVG + Date */}
                          <Svg
                            viewBox="0 0 448 512"
                            width={selectedFontSize + 0.2}
                            height={selectedFontSize + 0.2}
                            style={{ marginRight: 2 }}
                          >
                            <Path
                              d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM64 400l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16z"
                              fill="#515658"
                            />
                          </Svg>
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

                          <View style={{ width: 10 }} />

                          <Svg
                            viewBox="0 0 384 512"
                            width={selectedFontSize + 0.2}
                            height={selectedFontSize + 0.2}
                            style={{
                              marginRight: 2,
                              lineHeight: 0.1 + lineHeight,
                            }}
                          >
                            <Path
                              d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
                              fill="#515658"
                            />
                          </Svg>
                          <Text style={dynamicStyles.cityCountry}>
                            {resumeData.workExperience[0].city}
                          </Text>
                        </View>
                      </View>

                      {/* Description */}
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

                    {/* Remaining entries */}
                    {resumeData.workExperience.slice(1).map((job, index) => {
                      const isLastEntry =
                        index === resumeData.workExperience.slice(1).length - 1;
                      const { firstFew, remaining } = renderDraftContent(
                        job.description,
                        dynamicStyles,
                        2
                      );

                      return (
                        <View
                          key={index}
                          wrap={false}
                          style={[
                            dynamicStyles.experienceEntry,
                            { marginBottom: isLastEntry ? 0 : 10 },
                          ]}
                        >
                          <View
                            style={{
                              flexDirection: "row",
                              justifyContent: "space-between",
                              alignItems: "center",
                              flexWrap: "wrap",

                              lineHeight: lineHeight,
                            }}
                          >
                            <Text style={dynamicStyles.position}>
                              {job.workposition}
                            </Text>
                          </View>

                          <View
                            style={{
                              flexDirection: "row",
                              flexWrap: "wrap",
                              alignItems: "flex-start",
                              justifyContent: "space-between",
                              lineHeight: lineHeight,
                              marginBottom: 4,
                              // backgroundColor:"red",
                              alignContent: "center",
                            }}
                          >
                            <Text
                              style={[
                                dynamicStyles.company,
                                { flexShrink: 1, marginRight: 10 },
                              ]}
                            >
                              {job.company}
                            </Text>

                            <View
                              style={{
                                flexDirection: "row",
                                // alignItems: "center",
                                flexShrink: 0,
                                marginBottom: 4,
                                lineHeight: lineHeight,
                              }}
                            >
                              <Svg
                                viewBox="0 0 448 512"
                                width={selectedFontSize + 0.2}
                                height={selectedFontSize + 0.2}
                                style={{ marginRight: 2 }}
                              >
                                <Path
                                  d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM64 400l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16z"
                                  fill="#515658"
                                />
                              </Svg>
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
                              <View style={{ width: 10 }} />
                              <Svg
                                viewBox="0 0 384 512"
                                width={selectedFontSize + 0.2}
                                height={selectedFontSize + 0.2}
                                style={{
                                  marginRight: 2,
                                  lineHeight: 0.1 + lineHeight,
                                }}
                              >
                                <Path
                                  d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
                                  fill="#515658"
                                />
                              </Svg>
                              <Text style={dynamicStyles.cityCountry}>
                                {resumeData.workExperience[0].city}
                              </Text>
                            </View>
                          </View>

                          <View wrap={false}>{firstFew}</View>
                          {remaining && <View wrap>{remaining}</View>}
                        </View>
                      );
                    })}
                  </View>
                </View>
              )}

            {Array.isArray(resumeData.education) &&
              resumeData.education.length > 0 && (
                <View style={dynamicStyles.section}>
                  <View wrap={false}>
                    <Text style={dynamicStyles.heading}>Education</Text>
                    <View
                      style={[
                        dynamicStyles.educationEntry,
                        {
                          marginBottom:
                            resumeData.education.length > 1 ? 10 : 0,
                        },
                      ]}
                    >
                      <View
                        style={{
                          flexDirection: "row",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          lineHeight: effectiveLineHeight,
                        }}
                      >
                        <Text style={dynamicStyles.qualification}>
                          {resumeData.education[0].qualification} in{" "}
                          {resumeData.education[0].fieldOfStudy}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: "row",
                          flexWrap: "wrap",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          lineHeight: effectiveLineHeight,
                          // marginBottom: 4,
                        }}
                      >
                        <Text
                          style={[
                            dynamicStyles.institute,
                            { flexShrink: 1, marginRight: 10 },
                          ]}
                        >
                          {resumeData.education[0].institute}
                        </Text>
                        <View
                          style={{
                            flexDirection: "row",
                            // alignItems: "center",
                            flexShrink: 0,
                            marginBottom: 4,
                            lineHeight: lineHeight,
                          }}
                        >
                          <Svg
                            viewBox="0 0 448 512"
                            width={selectedFontSize + 0.2}
                            height={selectedFontSize + 0.2}
                            style={{ marginRight: 2 }}
                          >
                            <Path
                              d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM64 400l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16z"
                              fill="#515658"
                            />
                          </Svg>
                          <Text style={dynamicStyles.date}>
                            {resumeData.education[0].startMonth}{" "}
                            {resumeData.education[0].startYear} -{" "}
                            {resumeData.education[0].endMonth}{" "}
                            {resumeData.education[0].endYear}
                          </Text>

                          <View style={{ width: 10 }} />
                          <Svg
                            viewBox="0 0 384 512"
                            width={selectedFontSize + 0.2}
                            height={selectedFontSize + 0.2}
                            style={{
                              marginRight: 2,
                              lineHeight: 0.1 + lineHeight,
                            }}
                          >
                            <Path
                              d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
                              fill="#515658"
                            />
                          </Svg>
                          <Text style={[dynamicStyles.cityCountry]}>
                            {resumeData.education[0].cityCountry}
                          </Text>
                        </View>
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
                            flexWrap: "wrap",
                            lineHeight: effectiveLineHeight,
                          }}
                        >
                          <Text style={dynamicStyles.qualification}>
                            {edu.qualification} in {edu.fieldOfStudy}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: "row",
                            flexWrap: "wrap",
                            alignItems: "flex-start",
                            justifyContent: "space-between",
                            lineHeight: effectiveLineHeight,
                            // marginBottom: 4,
                            alignItems: "center",
                          }}
                        >
                          <Text
                            style={[
                              dynamicStyles.institute,
                              { flexShrink: 1, marginRight: 10 },
                            ]}
                          >
                            {edu.institute}
                          </Text>
                          <View
                            style={{
                              flexDirection: "row",
                              // alignItems: "center",
                              flexShrink: 0,
                              marginBottom: 4,
                              lineHeight: lineHeight,
                            }}
                          >
                            <Svg
                              viewBox="0 0 448 512"
                              width={selectedFontSize + 0.2}
                              height={selectedFontSize + 0.2}
                              style={{ marginRight: 2 }}
                            >
                              <Path
                                d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192zm64 80l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm128 0l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM64 400l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm144-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zm112 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16z"
                                fill="#515658"
                              />
                            </Svg>
                            <Text style={dynamicStyles.date}>
                              {edu.startMonth} {edu.startYear} - {edu.endMonth}{" "}
                              {edu.endYear}
                            </Text>
                            <View style={{ width: 10 }} />
                            <Svg
                              viewBox="0 0 384 512"
                              width={selectedFontSize + 0.2}
                              height={selectedFontSize + 0.2}
                              style={{
                                marginRight: 2,
                                lineHeight: 0.1 + lineHeight,
                              }}
                            >
                              <Path
                                d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
                                fill="#515658"
                              />
                            </Svg>
                            <Text
                              style={[
                                dynamicStyles.cityCountry,
                                { marginLeft: 0 },
                              ]}
                            >
                              {edu.cityCountry}
                            </Text>
                          </View>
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
                            marginBottom:
                              resumeData.projects.length > 1 ? 10 : 0,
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
                                {remaining && (
                                  <View wrap style={{ minHeight: 10 }}>
                                    {remaining}
                                  </View>
                                )}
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
                    const { firstFew, remaining } =
                      renderDraftContentForProjects(
                        project.description,
                        dynamicStyles,
                        2
                      );
                    return (
                      <View
                        key={index}
                        style={[
                          dynamicStyles.educationEntry,
                          { marginBottom: isLastEntry ? 0 : 12 },
                        ]}
                      >
                        <View wrap={false}>
                          <Text style={dynamicStyles.projectsheading}>
                            {project.name}
                          </Text>
                          <View wrap={false}>{firstFew}</View>
                        </View>
                        {remaining && (
                          <View wrap style={{ marginTop: 0, minHeight: 10 }}>
                            {remaining}
                          </View>
                        )}
                      </View>
                    );
                  })}
                </View>
              )}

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
                        <Text style={dynamicStyles.heading}>
                          {section.title}
                        </Text>
                        {firstFew}
                      </View>
                      {remaining && <View wrap>{remaining}</View>}
                    </View>
                  );
                })}
            <View style={dynamicStyles.spacer} fixed />
          </View>

          <View style={dynamicStyles.sidebar} wrap>
            {resumeData.profile &&
              htmlToPlainText(resumeData.profile).trim() && (
                <View style={dynamicStyles.section}>
                  <Text style={dynamicStyles.heading}>Summary</Text>
                  <View>
                    <Text style={dynamicStyles.summary}>
                      {htmlToPlainText(resumeData.profile)}
                    </Text>
                  </View>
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

            {Array.isArray(resumeData.languages) &&
              resumeData.languages.some(
                (lang) =>
                  typeof lang.language === "string" &&
                  lang.language.trim() !== ""
              ) && (
                <View style={dynamicStyles.section} wrap={false}>
                  <Text style={dynamicStyles.heading}>Languages</Text>
                  {renderLanguages(
                    resumeData.languages,
                    dynamicStyles,
                    primaryColor
                  )}
                </View>
              )}

            {Array.isArray(hobbies) && hobbies.length > 0 && (
              <View style={dynamicStyles.section} wrap={false}>
                <Text style={dynamicStyles.heading}>Hobbies</Text>
                {renderHobbies(hobbies, dynamicStyles)}
              </View>
            )}

            {/* Personal Details */}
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
        </View>
        {/* <View style={dynamicStyles.spacer} fixed /> */}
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

export default Four;
