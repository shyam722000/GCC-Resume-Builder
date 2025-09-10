import React from "react";
import { Text, View, Svg, Circle } from "@react-pdf/renderer";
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
      const styleRanges = parsedContent.blocks[blockIndex].inlineStyleRanges || [];

      if (!text) return null;

      let bullet = null;
      const isListItem =
        blockType === "unordered-list-item" || blockType === "ordered-list-item";

      if (isListItem) {
        if (blockType === "unordered-list-item") {
          bullet = <Text style={styles.listBullet}>• </Text>;
        } else {
          if (
            blockIndex === 0 ||
            filteredBlocks[blockIndex - 1].getType() !== "ordered-list-item"
          ) {
            orderedListCounter = 1;
          } else {
            orderedListCounter++;
          }
          bullet = <Text style={styles.listNumber}>{orderedListCounter}. </Text>;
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

      // Normal paragraph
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
    console.error("Error rendering Draft.js content:", error, "Raw description:", description);
    return {
      firstFew: <Text> {error.message}</Text>,
      remaining: null,
    };
  }
};


const renderDraftContentForAwards = (description, styles) => {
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

    return filteredBlocks.map((block, index) => renderBlock(block, index));
  } catch (error) {
    console.error(
      "Error rendering Draft.js content for Awards:",
      error,
      "Raw description:",
      description
    );
    return <Text>{error.message}</Text>;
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
        ? remainingBlocks.map((block, index) =>
            renderBlock(block, index + 2)
          )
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

// Render Draft.js content for Skills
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
            {renderStyledTextSegmentsForAwards(text, styleRanges, styles)}
          </View>
        );
      }

      orderedListCounter = 0;
      return (
        <View key={blockIndex} wrap={false}>
          {renderStyledTextSegmentsForAwards(text, styleRanges, styles)}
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
      "Error rendering Draft.js content for Skills:",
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

// Proficiency levels mapping
const proficiencyLevels = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Fluent: 4,
  Native: 5,
};

// Render Languages
const renderLanguages = (languages, styles) => {
  if (!languages || languages.length === 0) {
    return <Text></Text>;
  }

  const renderLanguageEntry = (lang, index) => {
    const filledCircles = proficiencyLevels[lang.proficiency] || 0;
    return (
      <View key={index} style={styles.languageRow} wrap={false}>
        <Text style={styles.languageName}>{lang.language}</Text>
        <View style={styles.languageCircles}>
          <Svg width={50} height={10}>
            {[...Array(5)].map((_, circleIndex) => (
              <Circle
                key={circleIndex}
                cx={circleIndex * 10 + 5}
                cy={5}
                r={3}
                fill={circleIndex < filledCircles ? "#fff" : "#666"}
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

// Render Hobbies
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
// Render styled text segments for Awards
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



// Render Personal Details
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

  return filteredDetails.map((detail, index) => (
    <Text key={index} style={styles.sidebarText}>
       <Text style={styles.label}>{detail.label}</Text>: {detail.value}
    </Text>
  ));
};
export {
  htmlToPlainText,
  renderDraftContentForProjects,
  renderDraftContent,
  renderDraftContentForAwards,
  renderDraftContentForCertifications,
  isCertificationContentEmpty,
  isProjectsSectionEmpty,
  isCustomSectionEmpty,
  renderDraftContentForSkills,
  renderLanguages,
  renderHobbies,
  renderPersonalDetails,
  renderStyledTextSegments,
  renderStyledTextSegmentsForAwards,
};