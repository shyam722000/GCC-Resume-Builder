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
  Circle,
  pdf,
  Svg,
  Path,
  Rect,
  Image,
  G,
} from "@react-pdf/renderer";
import email from "../../../../IMAGES/CVICONS/email.png";
import phone from "../../../../IMAGES/CVICONS/phone.png";
import { ResumeContext } from "../../../../context/ResumeContext";
import { convertFromRaw } from "draft-js";
import { format, isValid, parseISO } from "date-fns";
import {
  htmlToPlainText,
  renderDraftContentForProjects,
  renderDraftContent,
  renderDraftContentForAwards,
  renderDraftContentForCertifications,
  isCertificationContentEmpty,
  isProjectsSectionEmpty,
  isCustomSectionEmpty,
  renderDraftContentForSkills,
  renderHobbies,
  renderStyledTextSegments,
  renderStyledTextSegmentsForAwards,
} from "../../../../utils/Renderfnuctions";

const getContrastColor = (hexColor) => {
  if (!hexColor) return "#134f43";
  const rgb = parseInt(hexColor.substring(1), 16);
  const r = (rgb >> 16) & 0xff;
  const g = (rgb >> 8) & 0xff;
  const b = (rgb >> 0) & 0xff;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.5 ? "#134f43" : "#ffffff";
};

const proficiencyLevels = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Fluent: 4,
  Native: 5,
};

// Render Languages
const renderLanguages = (languages, styles, primaryColor = "#134f43") => {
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
                    ? primaryColor || "#134f43"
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

const Five = () => {
  const { resumeData } = useContext(ResumeContext);
  const [profileImageBase64, setProfileImageBase64] = useState(null);
  const iframeRef = useRef(null);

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

  const {
    primaryColor = "",
    secondaryColor = "",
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

  const bgColor = primaryColor || "#a8d5ba";
  const titlecolor = secondaryColor || "#a8d5ba";

  const dynamicStyles = StyleSheet.create({
    page: {
      flexDirection: "row",
      width: "100%",
      size: "A4",
      position: "relative",
    },
    mainContent: {
      width: "66%",
      paddingLeft: 15,
      paddingRight: 45,
      lineHeight: 1.5,
      color: "#394244",
      backgroundColor: "white",
      fontFamily: selectedFont,
    },
    sidebar: {
      //   position: "absolute",
      right: 0,
      left: 0,
      top: 0,
      bottom: 0,
      width: "34%",

      paddingLeft: 40,
      paddingRight: 15,
      fontFamily: selectedFont,
    },
    spacer: {
      height: 38,
      // backgroundColor:'#f00'
    },
    section: {
      marginBottom: 20,
      // borderWidth: 1,
      // backgroundColor:'#f00'
    },
    headingsection: {
      display: "flex",
      marginBottom: 13,
      alignItems: "center",
      flexDirection: "row",
      //   width: "100%",
      lineHeight: 1.5,
    },
    heading: {
      //   backgroundColor: "yellow",y
      // backgroundColor: "yellow",
      fontSize: 5 + selectedFontSize,
      fontWeight: "600",
      paddingBottom: 0,
      lineHeight: 1,
      color: secondaryColor || "#134f43",
      //   borderBottomWidth: 1.5,
      textTransform:
        capitalizationMode === "uppercase"
          ? "uppercase"
          : capitalizationMode === "capitalize"
          ? "capitalize"
          : "none",
    },
    sidebarHeading: {
      fontSize: 5 + selectedFontSize,
      fontWeight: "600",

      //   backgroundColor: "#f00",
      paddingBottom: 0,
      lineHeight: 1,
      color: secondaryColor || "#134f43",
      //   borderBottomWidth: 1.5,
      textTransform:
        capitalizationMode === "uppercase"
          ? "uppercase"
          : capitalizationMode === "capitalize"
          ? "capitalize"
          : "none",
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
    },
    languageRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      lineHeight: lineHeight,
    },
    languageName: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      // width: "25%",
      lineHeight: lineHeight,
      // backgroundColor:"red",
    },
    languageProficiency: {
      fontSize: 1 + selectedFontSize,
      color: "#394244",
      // width: "35%",
      marginRight: 2,
      // backgroundColor:"red",
      lineHeight: lineHeight,
    },
    languageCircles: {
      flexDirection: "row",
      width: "80%",
      justifyContent: "flex-end",
      lineHeight: +lineHeight,
    },
    summary: {
      fontSize: 1 + selectedFontSize,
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
      // fontSize: 10,

      flexShrink: 1,
      wordBreak: "break-word",
      width: "100%",
    },

    paragraphText: {
      // fontSize: 10,

      flexShrink: 1,
      wordBreak: "break-word",
      width: "100%",
    },

    experienceEntry: {},
    company: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
    },
    position: {
      fontSize: 3 + selectedFontSize,
      color: primaryColor || "#394244",
      fontWeight: 500,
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
      marginTop: 0,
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
    educationEntry: {
      lineHeight: lineHeight,
    },
    detailsContainer: {
      width: "100%",
    },
    detailRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 4,
    },
    label: {
      width: "60%",
      color: "#394244", // blue
      fontWeight: "bold",
      fontSize: 1 + selectedFontSize,
    },
    colon: {
      width: "5%",
      fontSize: 1 + selectedFontSize,
    },
    value: {
      width: "55%",
      fontSize: 1 + selectedFontSize,
    },
    projectsheading: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
      marginBottom: 2,
    },
    qualification: {
      fontSize: 0.1 + selectedSubheadingFontSize,
      fontWeight: 600,
      lineHeight: lineHeight,
    },
    institute: {
      fontSize: 3 + selectedFontSize,
      color: primaryColor || "#394244",
      fontWeight: 500,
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
      // marginTop:4,
    },
  });

  const PdfDocument = (
    <Document>
      <Page size="A4" style={dynamicStyles.page} wrap>
        <View style={dynamicStyles.sidebar}>
          <View style={dynamicStyles.spacer} fixed />

          {profileImageBase64 && (
            <View style={dynamicStyles.section}>
              <View
                style={{
                  position: "relative",
                  width: 130,
                  height: 115,
                  marginLeft: 4,
                  alignSelf: "flex-start",
                }}
              >
                <Svg
                  viewBox="0 0 108.17 113.24"
                  style={{
                    position: "absolute",
                    top: -9,
                    left: -7,
                    width: 130,
                    height: 130,
                    zIndex: 0,
                  }}
                >
                  <G>
                    {/* <Circle  fill={primaryColor || "#a8d5ba"} fillOpacity={0.8} cx="96.64" cy="26.75" r="10.31" /> */}
                    <Rect
                      fill={primaryColor || "#a8d5ba"}
                      x="9.14"
                      y="9.63"
                      width="82.74"
                      height="92.94"
                      rx="12"
                      ry="12"
                      transform="translate(16.81 -11.45) rotate(15.49)"
                    />
                    <Circle
                      fill={primaryColor || "#a8d5ba"}
                      cx="54.4"
                      cy="59.59"
                      r="43.15"
                    />
                    {/* <Circle  fill={primaryColor || "#a8d5ba"} fillOpacity={0.4} cx="24.73" cy="88.07" r="10.48"  /> */}
                  </G>
                </Svg>

                {/* Profile Image - Rendered Last (On Top) */}
                {profileImageBase64 && (
                  <Image
                    src={{ uri: profileImageBase64 }}
                    style={{
                      width: 98,
                      height: 98,
                      borderRadius: 55,
                      objectFit: "cover",
                      position: "absolute",
                      top: 10,
                      left: 10,
                      zIndex: 0,
                    }}
                  />
                )}
              </View>
            </View>
          )}

          {
  (typeof resumeData.phone === "string" && resumeData.phone.trim() !== "") ||
  (typeof resumeData.email === "string" && resumeData.email.trim() !== "") ||
  (typeof resumeData.city === "string" && resumeData.city.trim() !== "") ||
  (typeof resumeData.country === "string" && resumeData.country.trim() !== "") ||
  (typeof resumeData.linkedin === "string" && resumeData.linkedin.trim() !== "") ||
  (typeof resumeData.website === "string" && resumeData.website.trim() !== "") ? (
    <View style={dynamicStyles.section}>
      <View style={dynamicStyles.headingsection}>
        <View
          style={{
            width: 18,
            height: 18,
            backgroundColor: bgColor,
            borderRadius: 4,
            justifyContent: "center",
            alignItems: "center",
            padding: 4,
            flexDirection: "row",
            marginRight: "8px",
          }}
        >
          <Svg
            viewBox="0 0 512 512"
            width="14"
            height="14"
            fill={secondaryColor || "#134f43"}
          >
            <Path d="M96 0C60.7 0 32 28.7 32 64l0 384c0 35.3 28.7 64 64 64l288 0c35.3 0 64-28.7 64-64l0-384c0-35.3-28.7-64-64-64L96 0zM208 288l64 0c44.2 0 80 35.8 80 80c0 8.8-7.2 16-16 16l-192 0c-8.8 0-16-7.2-16-16c0-44.2 35.8-80 80-80zm-32-96a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zM512 80c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 64c0 8.8 7.2 16 16 16s16-7.2 16-16l0-64zM496 192c-8.8 0-16 7.2-16 16l0 64c0 8.8 7.2 16 16 16s16-7.2 16-16l0-64c0-8.8-7.2-16-16-16zm16 144c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 64c0 8.8 7.2 16 16 16s16-7.2 16-16l0-64z" />
          </Svg>
        </View>
        <Text style={dynamicStyles.sidebarHeading}>Contact</Text>
      </View>
      {typeof resumeData.phone === "string" && resumeData.phone.trim() !== "" && (
        <View
          style={{
            flexDirection: "row",
            marginBottom: 5,
            lineHeight: 0.1 + lineHeight,
          }}
        >
          {renderIcon(
            <Svg
              viewBox="0 0 24 24"
              width={4 + selectedFontSize}
              height={1 + selectedFontSize}
              style={{ marginRight: 4, lineHeight: 0.1 + lineHeight }}
            >
              <Path
                d="M21.384,17.752a2.108,2.108,0,0,1-.522,3.359,7.543,7.543,0,0,1-5.476.642C10.5,20.523,3.477,13.5,2.247,8.614a7.543,7.543,0,0,1,.642-5.476,2.108,2.108,0,0,1,3.359-.522L8.333,4.7a2.094,2.094,0,0,1,.445,2.328A3.877,3.877,0,0,1,8,8.2c-2.384,2.384,5.417,10.185,7.8,7.8a3.877,3.877,0,0,1,1.173-.781,2.092,2.092,0,0,1,2.328.445Z"
                fill={secondaryColor || "#134f43"}
              />
            </Svg>
          )}
          <Text style={dynamicStyles.sidebarText}>{resumeData.phone}</Text>
        </View>
      )}
      {typeof resumeData.email === "string" && resumeData.email.trim() !== "" && (
        <View
          style={{
            flexDirection: "row",
            marginBottom: 5,
            lineHeight: 0.1 + lineHeight,
          }}
        >
          {renderIcon(
            <Svg
              viewBox="0 0 512 512"
              width={4 + selectedFontSize}
              height={1 + selectedFontSize}
              style={{ marginRight: 4, lineHeight: 0.1 + lineHeight }}
            >
              <Path
                d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z"
                fill={secondaryColor || "#134f43"}
              />
            </Svg>
          )}
          <Text style={dynamicStyles.sidebarText}>{resumeData.email}</Text>
        </View>
      )}
      {(typeof resumeData.city === "string" && resumeData.city.trim() !== "") ||
      (typeof resumeData.country === "string" && resumeData.country.trim() !== "") ? (
        <View
          style={{
            flexDirection: "row",
            marginBottom: 5,
            lineHeight: 0.1 + lineHeight,
          }}
        >
          {renderIcon(
            <Svg
              viewBox="0 0 384 512"
              width={4 + selectedFontSize}
              height={1 + selectedFontSize}
              style={{ marginRight: 4, lineHeight: 0.1 + lineHeight }}
            >
              <Path
                d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"
                fill={secondaryColor || "#134f43"}
              />
            </Svg>
          )}
          <Text style={dynamicStyles.sidebarText}>
            {(resumeData.city || "") +
              (resumeData.city && resumeData.country ? ", " : "") +
              (resumeData.country || "")}
          </Text>
        </View>
      ) : null}
      {typeof resumeData.linkedin === "string" && resumeData.linkedin.trim() !== "" && (
        <View
          style={{
            flexDirection: "row",
            marginBottom: 5,
            lineHeight: 0.1 + lineHeight,
          }}
        >
          {renderIcon(
            <Svg
              viewBox="0 0 512 512"
              width={4 + selectedFontSize}
              height={1 + selectedFontSize}
              style={{ marginRight: 4, lineHeight: 0.1 + lineHeight }}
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
                                    592 -20 645 -27 94 -64 161 -113 204 -60 53 -118 71

 -224 71 -77 0 -94 -4
                                    -148 -30 -73 -37 -125 -92 -163 -174 -63 -136 -62 -127 -68 -758 l-6 -577
                                    -23 -23 c-22 -23 -27 -23 -292 -26 -296 -3 -316 0 -339 55 -8 21 -11 289 -9
                                    1031 l3 1004 28 24 28 24 275 0 c169 0 283 -4 294 -10 33 -18 44 -51 50 -148
                                    l5 -93 39 50 c135 178 399 264 703 230z m-1767 -57 c19 -19 30 -43 35 -73
                                    3 -24 5 -476 3 -1004 -3 -905 -4 -962 -21 -986 -32 -47 -54 -50 -335 -47
                                    l-262 3 -27 28 -28 27 -3 993 c-1 545 0 1003 3 1015 3 13 18 35 32 48 l26 24
                                    274 0 275 0 28 -28z"
                  fill={secondaryColor || "#134f43"}
                />
              </G>
            </Svg>
          )}
          <Text style={dynamicStyles.sidebarText}>
            {resumeData.linkedin.replace(/^https?:\/\//, "")}
          </Text>
        </View>
      )}
      {typeof resumeData.website === "string" && resumeData.website.trim() !== "" && (
        <View
          style={{
            flexDirection: "row",
            lineHeight: 0.1 + lineHeight,
          }}
        >
          {renderIcon(
            <Svg
              viewBox="0 0 512 512"
              width={4 + selectedFontSize}
              height={1 + selectedFontSize}
              style={{ marginRight: 4, lineHeight: 0.1 + lineHeight }}
            >
              <Path
                d="M352 256c0 22.2-1.2 43.6-3.3 64l-185.3 0c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64l185.3 0c2.2 20.4 3.3 41.8 3.3 64zm28.8-64l123.1 0c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64l-123.1 0c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32l-116.7 0c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0l-176.6 0c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0L18.6 160C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192l123.1 0c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64L8.1 320C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6l176.6 0c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352l116.7 0zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6l116.7 0z"
                fill={secondaryColor || "#134f43"}
              />
            </Svg>
          )}
          <Text style={dynamicStyles.sidebarText}>
            {resumeData.website.replace(/^https?:\/\//, "")}
          </Text>
        </View>
      )}
    </View>
  ) : null}

          {resumeData.awards &&
            resumeData.awards.blocks &&
            resumeData.awards.blocks.some(
              (block) => block.text && block.text.trim() !== ""
            ) && (
              <View style={dynamicStyles.section}>
                <View style={dynamicStyles.headingsection}>
                  <View
                    style={{
                      width: 18,
                      height: 18,
                      backgroundColor: bgColor,
                      borderRadius: 4,
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 4,
                      flexDirection: "row",
                      marginRight: "8px",
                    }}
                  >
                    <Svg
                      viewBox="0 0 576 512"
                      width="14"
                      height="14"
                      fill={secondaryColor || "#134f43"}
                    >
                      <Path d="M400 0L176 0c-26.5 0-48.1 21.8-47.1 48.2c.2 5.3 .4 10.6 .7 15.8L24 64C10.7 64 0 74.7 0 88c0 92.6 33.5 157 78.5 200.7c44.3 43.1 98.3 64.8 138.1 75.8c23.4 6.5 39.4 26 39.4 45.6c0 20.9-17 37.9-37.9 37.9L192 448c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-26.1 0C337 448 320 431 320 410.1c0-19.6 15.9-39.2 39.4-45.6c39.9-11 93.9-32.7 138.2-75.8C542.5 245 576 180.6 576 88c0-13.3-10.7-24-24-24L446.4 64c.3-5.2 .5-10.4 .7-15.8C448.1 21.8 426.5 0 400 0zM48.9 112l84.4 0c9.1 90.1 29.2 150.3 51.9 190.6c-24.9-11-50.8-26.5-73.2-48.3c-32-31.1-58-76-63-142.3zM464.1 254.3c-22.4 21.8-48.3 37.3-73.2 48.3c22.7-40.3 42.8-100.5 51.9-190.6l84.4 0c-5.1 66.3-31.1 111.2-63 142.3z" />
                    </Svg>{" "}
                  </View>

                  <Text style={dynamicStyles.sidebarHeading}>Awards</Text>
                </View>
                {renderDraftContentForAwards(
                  JSON.stringify(resumeData.awards),
                  dynamicStyles
                )}
              </View>
            )}

          <View style={dynamicStyles.section}>
            {resumeData.skills &&
              resumeData.skills.blocks &&
              resumeData.skills.blocks.some(
                (block) => block.text && block.text.trim() !== ""
              ) && (
                <>
                  <View wrap={false}>
                    <View style={dynamicStyles.headingsection}>
                      <View
                        style={{
                          width: 18,
                          height: 18,
                          backgroundColor: bgColor,
                          borderRadius: 4,
                          justifyContent: "center",
                          alignItems: "center",
                          padding: 4,
                          flexDirection: "row",
                          marginRight: "8px",
                        }}
                      >
                        <Svg
                          viewBox="0 0 512 512"
                          width="14"
                          height="14"
                          fill={secondaryColor || "#134f43"}
                        >
                          <G
                            transform="translate(0,512) scale(0.1,-0.1)"
                            stroke="none"
                          >
                            <Path d="M2972 4947 c-154 -56 -191 -257 -67 -365 47 -42 77 -53 140 -53 63 0 93 11 140 53 48 42 74 99 75 162 0 147 -150 253 -288 203z" />
                            <Path d="M2997 4367 c-59 -60 -273 -321 -281 -342 -8 -20 -5 -31 11 -53 43 -57 81 -43 168 62 39 47 73 85 78 85 4 1 7 -307 7 -683 l0 -684 -47 -12 c-27 -6 -73 -25 -103 -41 l-54 -29 -483 482 c-266 266 -479 484 -474 486 5 2 56 -1 112 -6 114 -10 140 -5 158 34 12 27 2 62 -23 83 -10 8 -95 20 -238 32 -196 17 -224 17 -244 4 -12 -8 -25 -24 -29 -35 -6 -18 18 -361 31 -438 9 -59 76 -79 120 -35 15 15 16 32 10 138 l-7 120 485 -484 485 -485 -20 -28 c-22 -30 -59 -127 -59 -153 0 -13 -78 -15 -685 -15 -377 0 -685 3 -685 8 1 4 22 24 48 44 134 106 154 139 114 189 -39 47 -65 34 -248 -120 -93 -79 -173 -151 -178 -161 -19 -41 4 -68 176 -214 184 -157 205 -167 246 -123 44 46 24 79 -113 194 l-50 42 686 1 687 0 6 -35 c4 -20 22 -64 40 -99 l33 -64 -484 -483 -484 -484 7 123 c6 110 5 125 -11 142 -26 28 -78 26 -102 -4 -16 -19 -22 -62 -36 -244 -20 -239 -18 -256 30 -268 33 -9 442 25 466 38 26 13 38 53 27 83 -16 41 -44 47 -165 37 -61 -5 -111 -8 -112 -7 -1 0 215 218 481 484 l483 483 54 -28 c184 -93 392 -63 534 80 133 133 170 342 89 512 -52 110 -175 212 -291 243 l-43 12 0 685 0 685 61 -73 c83 -99 97 -110 132 -106 38 4 72 47 63 80 -6 22 -273 343 -299 360 -23 14 -58 8 -80 -15z" />
                            <Path d="M1280 4240 c-176 -33 -237 -247 -105 -368 88 -82 202 -82 291 0 158 146 26 408 -186 368z" />
                            <Path d="M3240 3351 l0 -269 33 -7 c17 -4 73 -27 124 -51 51 -24 100 -44 111 -44 10 0 33 16 52 35 19 19 43 35 55 35 20 0 156 -126 177 -164 11 -19 0 -41 -41 -80 -17 -17 -31 -36 -31 -45 0 -8 14 -39 30 -68 17 -30 45 -95 61 -146 17 -51 36 -95 43 -99 6 -4 34 -8 62 -8 27 0 55 -5 62 -12 8 -8 12 -51 12 -130 0 -135 -2 -138 -88 -138 -58 0 -65 -7 -82 -77 -6 -29 -32 -92 -56 -140 -24 -49 -44 -94 -44 -102 0 -8 18 -33 40 -58 l41 -43 -18 -31 c-24 -41 -149 -159 -168 -159 -9 0 -35 18 -59 40 -24 22 -48 40 -53 40 -5 0 -36 -15 -69 -32 -32 -18 -99 -47 -149 -63 l-90 -31 -5 -61 c-3 -34 -11 -68 -18 -75 -18 -18 -236 -18 -254 0 -7 7 -15 41 -18 75 l-5 62 -80 26 c-44 14 -104 38 -134 53 l-54 28 -200 -200 -200 -200 61 -73 c34 -40 62 -80 62 -90 0 -19 -48 -772 -53 -841 l-4 -48 624 0 c490 0 624 3 628 13 2 6 25 100 50 208 l46 195 242 63 c133 35 276 76 318 92 126 48 174 116 180 257 l3 53 -100 66 c-54 36 -103 69 -107 73 -5 4 41 34 101 65 l109 58 6 115 c4 63 8 116 10 118 2 2 50 10 108 19 165 24 170 25 195 52 47 51 41 64 -185 408 l-209 317 -6 96 c-27 398 -61 515 -206 711 -183 247 -440 409 -741 466 -133 25 -119 56 -119 -254z" />
                            <Path d="M2724 3575 c-156 -46 -256 -90 -382 -168 l-82 -52 182 -182 181 -182 51 26 c28 15 80 36 116 48 l65 23 3 256 2 256 -27 -1 c-16 0 -64 -11 -109 -24z" />
                            <Path d="M1942 3024 c-89 -133 -166 -336 -179 -472 l-6 -62 253 2 254 3 8 35 c5 19 26 70 45 113 l37 78 -185 184 -184 185 -43 -66z" />
                            <Path d="M532 2507 c-154 -56 -191 -257 -67 -365 47 -42 77 -53 140 -53 63 0 93 11 140 53 48 42 74 99 75 162 0 147 -150 253 -288 203z" />
                            <Path d="M1791 2023 c33 -151 88 -297 161 -428 l42 -76 182 182 181 181 -24 45 c-14 24 -36 74 -49 111 l-23 67 -245 3 -244 2 19 -87z" />
                            <Path d="M1240 779 c-84 -35 -134 -111 -134 -204 0 -162 165 -262 311 -190 148 74 160 280 22 372 -33 22 -55 28 -108 30 -36 2 -77 -2 -91 -8z" />
                          </G>
                        </Svg>{" "}
                      </View>

                      <Text style={dynamicStyles.sidebarHeading}>Skills</Text>
                    </View>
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
                </>
              )}
          </View>

          {/* Languages */}
          {Array.isArray(resumeData.languages) &&
            resumeData.languages.some(
              (lang) =>
                typeof lang.language === "string" && lang.language.trim() !== ""
            ) && (
              <View style={dynamicStyles.section} wrap={false}>
                <View style={dynamicStyles.headingsection}>
                  <View
                    style={{
                      width: 18,
                      height: 18,
                      backgroundColor: bgColor,
                      borderRadius: 4,
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 4,
                      flexDirection: "row",
                      marginRight: "8px",
                    }}
                  >
                    <Svg
                      viewBox="0 0 512 512"
                      width="14"
                      height="14"
                      fill={secondaryColor || "#134f43"}
                    >
                      <Path d="M57.7 193l9.4 16.4c8.3 14.5 21.9 25.2 38 29.8L163 255.7c17.2 4.9 29 20.6 29 38.5l0 39.9c0 11 6.2 21 16 25.9s16 14.9 16 25.9l0 39c0 15.6 14.9 26.9 29.9 22.6c16.1-4.6 28.6-17.5 32.7-33.8l2.8-11.2c4.2-16.9 15.2-31.4 30.3-40l8.1-4.6c15-8.5 24.2-24.5 24.2-41.7l0-8.3c0-12.7-5.1-24.9-14.1-33.9l-3.9-3.9c-9-9-21.2-14.1-33.9-14.1L257 256c-11.1 0-22.1-2.9-31.8-8.4l-34.5-19.7c-4.3-2.5-7.6-6.5-9.2-11.2c-3.2-9.6 1.1-20 10.2-24.5l5.9-3c6.6-3.3 14.3-3.9 21.3-1.5l23.2 7.7c8.2 2.7 17.2-.4 21.9-7.5c4.7-7 4.2-16.3-1.2-22.8l-13.6-16.3c-10-12-9.9-29.5 .3-41.3l15.7-18.3c8.8-10.3 10.2-25 3.5-36.7l-2.4-4.2c-3.5-.2-6.9-.3-10.4-.3C163.1 48 84.4 108.9 57.7 193zM464 256c0-36.8-9.6-71.4-26.4-101.5L412 164.8c-15.7 6.3-23.8 23.8-18.5 39.8l16.9 50.7c3.5 10.4 12 18.3 22.6 20.9l29.1 7.3c1.2-9 1.8-18.2 1.8-27.5zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z" />
                    </Svg>{" "}
                  </View>

                  <Text style={dynamicStyles.sidebarHeading}>Languages</Text>
                </View>
                {renderLanguages(
                  resumeData.languages,
                  dynamicStyles,
                  primaryColor
                )}
              </View>
            )}

          <View style={dynamicStyles.section}>
            {Array.isArray(hobbies) && hobbies.length > 0 ? (
              <View wrap={false}>
                <View style={dynamicStyles.headingsection}>
                  <View
                    style={{
                      width: 18,
                      height: 18,
                      backgroundColor: bgColor,
                      borderRadius: 4,
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 4,
                      flexDirection: "row",
                      marginRight: "8px",
                    }}
                  >
                    <Svg
                      viewBox="0 0 512.000000 512.000000"
                      width="14"
                      height="14"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <G
                        transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                        fill={secondaryColor || "#134f43"}
                        stroke="none"
                      >
                        <Path d="M1530 5102 c-19 -9 -45 -32 -57 -51 l-23 -34 0 -606 c0 -565 1 -609 18 -641 17 -32 58 -55 480 -268 l462 -232 0 730 0 730 -390 195 c-264 132 -401 195 -423 195 -18 0 -48 -8 -67 -18z" />
                        <Path d="M3100 4925 l-390 -195 0 -730 0 -730 462 232 c422 213 463 236 480 268 17 32 18 76 18 641 l0 606 -23 34 c-26 40 -79 69 -124 69 -22 0 -159 -63 -423 -195z" />
                        <Path d="M3678 3335 c-216 -53 -394 -233 -449 -455 -18 -73 -15 -228 5 -315 26 -105 115 -276 196 -377 139 -171 364 -344 608 -467 111 -56 144 -55 264 5 260 131 497 319 635 504 127 170 194 379 180 561 -24 312 -289 559 -600 559 -101 0 -196 -22 -282 -65 l-68 -35 -71 35 c-39 19 -98 42 -131 50 -72 18 -210 18 -287 0z" />
                        <Path d="M1247 3255 c-90 -19 -182 -45 -213 -60 -112 -55 -199 -173 -224 -304 -6 -31 -10 -228 -10 -466 l0 -413 -72 26 c-58 20 -92 26 -168 26 -123 1 -211 -26 -314 -95 -195 -130 -281 -344 -230 -572 58 -256 271 -427 534 -427 247 1 439 137 526 375 17 45 19 95 24 490 l5 440 210 43 c245 50 324 81 411 164 100 95 154 195 174 326 29 183 -64 363 -229 444 -58 29 -75 33 -165 35 -83 2 -129 -4 -259 -32z" />
                        <Path d="M2463 2529 c-215 -36 -383 -191 -438 -404 -19 -76 -19 -214 0 -289 53 -203 217 -355 430 -400 68 -14 69 -14 24 -15 -69 -1 -224 -30 -308 -58 -512 -167 -881 -658 -881 -1173 0 -74 3 -92 23 -121 49 -74 -42 -69 1247 -69 1289 0 1198 -5 1247 69 20 29 23 47 23 121 0 303 -141 630 -369 858 -209 209 -488 343 -765 368 l-78 7 71 18 c193 49 341 188 403 379 29 92 29 241 -2 330 -91 267 -352 425 -627 379z" />
                      </G>
                    </Svg>{" "}
                  </View>

                  <Text style={dynamicStyles.sidebarHeading}>Hobbies</Text>
                </View>
                {renderHobbies(hobbies, dynamicStyles)}
              </View>
            ) : null}
          </View>

          <View style={dynamicStyles.section}>
            {(dateOfBirth ||
              nationality ||
              maritalStatus ||
              visaStatus ||
              gender ||
              religion ||
              passport ||
              other) && (
              <View wrap={false}>
                <View style={dynamicStyles.headingsection}>
                  <View
                    style={{
                      width: 18,
                      height: 18,
                      backgroundColor: bgColor,
                      borderRadius: 4,
                      justifyContent: "center",
                      alignItems: "center",
                      padding: 4,
                      flexDirection: "row",
                      marginRight: "8px",
                    }}
                  >
                    <Svg
                      viewBox="0 0 512.000000 512.000000"
                      width="14"
                      height="14"
                      preserveAspectRatio="xMidYMid meet"
                    >
                      <G
                        transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                        fill={secondaryColor || "#134f43"}
                        stroke="none"
                      >
                        <Path
                          d="M567 4580 c-173 -30 -318 -178 -347 -356 -13 -80 -13 -3248 0 -3328
        30 -183 173 -326 356 -356 80 -13 3888 -13 3968 0 183 30 326 173 356 356
        14 86 13 2833 -1 2910 -31 167 -150 296 -314 339 -52 13 -208 15 -1209 15
        l-1149 0 -176 173 c-193 190 -249 228 -366 247 -71 12 -1048 11 -1118 0z
        m2169 -1030 c261 -66 469 -277 530 -536 22 -96 20 -250 -5 -347 -90 -346
        -433 -583 -782 -538 -371 48 -639 348 -640 716 -1 169 47 312 146 444 170
        224 475 330 751 261z m446 -1461 c119 -25 236 -103 301 -201 189 -288 45
        -666 -288 -753 -88 -22 -1182 -22 -1270 0 -261 68 -426 337 -360 589 47
        181 184 320 358 362 69 17 1180 19 1259 3z"
                        />
                      </G>
                    </Svg>{" "}
                  </View>

                  <Text style={dynamicStyles.sidebarHeading}>
                    Personal Details
                  </Text>
                </View>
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
          </View>

          <View style={dynamicStyles.spacer} fixed />
        </View>

        <View style={dynamicStyles.mainContent} wrap>
          <View style={dynamicStyles.spacer} fixed />
          <Text
            style={{
              fontSize: 28,
              fontWeight: 500,
              lineHeight: 1,
              marginBottom: 8,
              fontFamily: selectedFont,
              // backgroundColor:"yellow",
            }}
          >
            {resumeData.firstName} {resumeData.lastName}
          </Text>
         {typeof resumeData.jobTitle === "string" && resumeData.jobTitle.trim() !== "" && (
  <Text
    style={{
      fontSize: 6 + selectedFontSize,
      color: secondaryColor || "#134f43",
      marginBottom: 20,
      fontWeight: 400,
      fontFamily: selectedFont,
      backgroundColor: bgColor,
      justifyContent: "center",
      alignItems: "center",
      lineHeight: 1.2,
      padding: 5,
      borderRadius: 7,
      alignSelf: "flex-start",
    }}
  >
    {resumeData.jobTitle}
  </Text>
)}


          {resumeData.profile && htmlToPlainText(resumeData.profile).trim() && (
            <View style={dynamicStyles.section} wrap>
              <View style={dynamicStyles.headingsection}>
                <View
                  style={{
                    width: 18,
                    height: 18,
                    backgroundColor: bgColor,
                    borderRadius: 4,
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 4,
                    flexDirection: "row",
                    marginRight: "8px",
                  }}
                >
                  <Svg
                    viewBox="0 0 448 512"
                    width="14"
                    height="14"
                    style={{ display: "flex" }} // 'block' isn't valid in React Native SVG
                  >
                    <Path
                      fill={secondaryColor || "#134f43"}
                      d="M224 256A128 128 0 1 0 224 0a128 128 0 1 0 0 256zm-45.7 48C79.8 304 0 383.8 0 482.3C0 498.7 13.3 512 29.7 512l388.6 0c16.4 0 29.7-13.3 29.7-29.7C448 383.8 368.2 304 269.7 304l-91.4 0z"
                    />
                  </Svg>
                </View>

                <Text style={dynamicStyles.heading}>Summary</Text>
              </View>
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
        <View style={dynamicStyles.headingsection}>
          <View
            style={{
              width: 18,
              height: 18,
              backgroundColor: bgColor,
              borderRadius: 4,
              justifyContent: "center",
              alignItems: "center",
              padding: 4,
              flexDirection: "row",
              marginRight: "8px",
            }}
          >
            <Svg
              viewBox="0 0 512 512"
              width="14"
              height="14"
              preserveAspectRatio="xMidYMid meet"
              style={{ display: "block" }}
            >
              <Path
                fill={secondaryColor || "#134f43"}
                d="M184 48l144 0c4.4 0 8 3.6 8 8l0 40L176 96l0-40c0-4.4 3.6-8 8-8zm-56 8l0 40L64 96C28.7 96 0 124.7 0 160l0 96 192 0 128 0 192 0 0-96c0-35.3-28.7-64-64-64l-64 0 0-40c0-30.9-25.1-56-56-56L184 0c-30.9 0-56 25.1-56 56zM512 288l-192 0 0 32c0 17.7-14.3 32-32 32l-64 0c-17.7 0-32-14.3-32-32l0-32L0 288 0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-128z"
              />
            </Svg>
          </View>

          <Text style={dynamicStyles.heading}>Experience</Text>
        </View>
        {resumeData.workExperience.map((job, jobIndex) => {
          const { firstFew, remaining } = renderDraftContent(
            job.description,
            dynamicStyles,
            2
          );
          const isLastEntry =
            jobIndex === resumeData.workExperience.length - 1;

          return (
            <View
              key={jobIndex}
              style={[
                dynamicStyles.experienceEntry,
                { marginBottom: isLastEntry ? 0 : 8 }, // Remove marginBottom for the last entry
              ]}
            >
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  lineHeight: lineHeight,
                  marginBottom: 2,
                }}
              >
                <Text style={dynamicStyles.company}>{job.company}</Text>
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
                  lineHeight: lineHeight,
                }}
              >
                <Text style={dynamicStyles.position}>{job.workposition}</Text>
                <Text style={dynamicStyles.cityCountry}>{job.city}</Text>
              </View>

              <View wrap={false}>{firstFew}</View>
              {remaining && <View wrap>{remaining}</View>}
            </View>
          );
        })}
      </View>
    </View>
  )}

          {/* Education */}
          {Array.isArray(resumeData.education) &&
            resumeData.education.length > 0 && (
              <View style={dynamicStyles.section}>
                <View wrap={false}>
                  <View style={dynamicStyles.headingsection}>
                    <View
                      style={{
                        width: 18,
                        height: 18,
                        backgroundColor: bgColor,
                        borderRadius: 4,
                        justifyContent: "center",
                        alignItems: "center",
                        padding: 4,
                        flexDirection: "row",
                        marginRight: "8px",
                      }}
                    >
                      <Svg
                        viewBox="0 0 640 512"
                        width="14"
                        height="14"
                        preserveAspectRatio="xMidYMid meet"
                        style={{ display: "block" }}
                      >
                        <Path
                          fill={secondaryColor || "#134f43"}
                          d="M320 32c-8.1 0-16.1 1.4-23.7 4.1L15.8 137.4C6.3 140.9 0 149.9 0 160s6.3 19.1 15.8 22.6l57.9 20.9C57.3 229.3 48 259.8 48 291.9l0 28.1c0 28.4-10.8 57.7-22.3 80.8c-6.5 13-13.9 25.8-22.5 37.6C0 442.7-.9 448.3 .9 453.4s6 8.9 11.2 10.2l64 16c4.2 1.1 8.7 .3 12.4-2s6.3-6.1 7.1-10.4c8.6-42.8 4.3-81.2-2.1-108.7C90.3 344.3 86 329.8 80 316.5l0-24.6c0-30.2 10.2-58.7 27.9-81.5c12.9-15.5 29.6-28 49.2-35.7l157-61.7c8.2-3.2 17.5 .8 20.7 9s-.8 17.5-9 20.7l-157 61.7c-12.4 4.9-23.3 12.4-32.2 21.6l159.6 57.6c7.6 2.7 15.6 4.1 23.7 4.1s16.1-1.4 23.7-4.1L624.2 182.6c9.5-3.4 15.8-12.5 15.8-22.6s-6.3-19.1-15.8-22.6L343.7 36.1C336.1 33.4 328.1 32 320 32zM128 408c0 35.3 86 72 192 72s192-36.7 192-72L496.7 262.6 354.5 314c-11.1 4-22.8 6-34.5 6s-23.5-2-34.5-6L143.3 262.6 128 408z"
                        />
                      </Svg>
                    </View>

                    <Text style={dynamicStyles.heading}>Education</Text>
                  </View>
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

          {/* Certifications */}
          {resumeData.certifications &&
            !isCertificationContentEmpty(resumeData.certifications) && (
              <View style={dynamicStyles.section} wrap>
                <View wrap={false}>
                  <View style={dynamicStyles.headingsection}>
                    <View
                      style={{
                        width: 18,
                        height: 18,
                        backgroundColor: bgColor,
                        borderRadius: 4,
                        justifyContent: "center",
                        alignItems: "center",
                        padding: 4,
                        flexDirection: "row",
                        marginRight: "8px",
                      }}
                    >
                      <Svg
                        viewBox="0 0 384 512"
                        width="14"
                        height="14"
                        preserveAspectRatio="xMidYMid meet"
                        style={{ display: "block" }}
                      >
                        <Path
                          fill={secondaryColor || "#134f43"}
                          d="M173.8 5.5c11-7.3 25.4-7.3 36.4 0L228 17.2c6 3.9 13 5.8 20.1 5.4l21.3-1.3c13.2-.8 25.6 6.4 31.5 18.2l9.6 19.1c3.2 6.4 8.4 11.5 14.7 14.7L344.5 83c11.8 5.9 19 18.3 18.2 31.5l-1.3 21.3c-.4 7.1 1.5 14.2 5.4 20.1l11.8 17.8c7.3 11 7.3 25.4 0 36.4L366.8 228c-3.9 6-5.8 13-5.4 20.1l1.3 21.3c.8 13.2-6.4 25.6-18.2 31.5l-19.1 9.6c-6.4 3.2-11.5 8.4-14.7 14.7L301 344.5c-5.9 11.8-18.3 19-31.5 18.2l-21.3-1.3c-7.1-.4-14.2 1.5-20.1 5.4l-17.8 11.8c-11 7.3-25.4 7.3-36.4 0L156 366.8c-6-3.9-13-5.8-20.1-5.4l-21.3 1.3c-13.2 .8-25.6-6.4-31.5-18.2l-9.6-19.1c-3.2-6.4-8.4-11.5-14.7-14.7L39.5 301c-11.8-5.9-19-18.3-18.2-31.5l1.3-21.3c.4-7.1-1.5-14.2-5.4-20.1L5.5 210.2c-7.3-11-7.3-25.4 0-36.4L17.2 156c3.9-6 5.8-13 5.4-20.1l-1.3-21.3c-.8-13.2 6.4-25.6 18.2-31.5l19.1-9.6C65 70.2 70.2 65 73.4 58.6L83 39.5c5.9-11.8 18.3-19 31.5-18.2l21.3 1.3c7.1 .4 14.2-1.5 20.1-5.4L173.8 5.5zM272 192a80 80 0 1 0 -160 0 80 80 0 1 0 160 0zM1.3 441.8L44.4 339.3c.2 .1 .3 .2 .4 .4l9.6 19.1c11.7 23.2 36 37.3 62 35.8l21.3-1.3c.2 0 .5 0 .7 .2l17.8 11.8c5.1 3.3 10.5 5.9 16.1 7.7l-37.6 89.3c-2.3 5.5-7.4 9.2-13.3 9.7s-11.6-2.2-14.8-7.2L74.4 455.5l-56.1 8.3c-5.7 .8-11.4-1.5-15-6s-4.3-10.7-2.1-16zm248 60.4L211.7 413c5.6-1.8 11-4.3 16.1-7.7l17.8-11.8c.2-.1 .4-.2 .7-.2l21.3 1.3c26 1.5 50.3-12.6 62-35.8l9.6-19.1c.1-.2 .2-.3 .4-.4l43.2 102.5c2.2 5.3 1.4 11.4-2.1 16s-9.3 6.9-15 6l-56.1-8.3-32.2 49.2c-3.2 5-8.9 7.7-14.8 7.2s-11-4.3-13.3-9.7z"
                        />
                      </Svg>
                    </View>

                    <Text style={dynamicStyles.heading}>Certifications</Text>
                  </View>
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
                  <View style={dynamicStyles.headingsection}>
                    <View
                      style={{
                        width: 18,
                        height: 18,
                        backgroundColor: bgColor,
                        borderRadius: 4,
                        justifyContent: "center",
                        alignItems: "center",
                        padding: 4,
                        flexDirection: "row",
                        marginRight: "8px",
                      }}
                    >
                      <Svg
                        viewBox="0 0 576 512"
                        width="14"
                        height="14"
                        preserveAspectRatio="xMidYMid meet"
                        style={{ display: "block" }}
                      >
                        <Path
                          fill={secondaryColor || "#134f43"}
                          d="M0 80C0 53.5 21.5 32 48 32l96 0c26.5 0 48 21.5 48 48l0 16 192 0 0-16c0-26.5 21.5-48 48-48l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-16-192 0 0 16c0 1.7-.1 3.4-.3 5L272 288l96 0c26.5 0 48 21.5 48 48l0 96c0 26.5-21.5 48-48 48l-96 0c-26.5 0-48-21.5-48-48l0-96c0-1.7 .1-3.4 .3-5L144 224l-96 0c-26.5 0-48-21.5-48-48L0 80z"
                        />
                      </Svg>
                    </View>

                    <Text style={dynamicStyles.heading}>Projects</Text>
                  </View>
                  {resumeData.projects.length > 0 && (
                    <View
                      style={[
                        dynamicStyles.educationEntry,
                        {
                          marginBottom: resumeData.projects.length > 1 ? 15 : 0,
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
                              2 // Minimum 2 blocks on first page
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
                {/* Remaining projects */}
                {resumeData.projects.slice(1).map((project, index) => {
                  const isLastEntry =
                    index === resumeData.projects.slice(1).length - 1;
                  const { firstFew, remaining } = renderDraftContentForProjects(
                    project.description,
                    dynamicStyles,
                    2 // Minimum 2 blocks on first page
                  );
                  return (
                    <View
                      key={index}
                      style={[
                        dynamicStyles.educationEntry,
                        { marginBottom: isLastEntry ? 0 : 15 },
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
                      { marginBottom: isLastSection ? 0 : 20 },
                    ]}
                    wrap
                  >
                    <View wrap={false}>
                      <View style={dynamicStyles.headingsection}>
                        <View
                          style={{
                            width: 18,
                            height: 18,
                            backgroundColor: bgColor,
                            borderRadius: 4,
                            justifyContent: "center",
                            alignItems: "center",
                            padding: 4,
                            flexDirection: "row",
                            marginRight: "8px",
                          }}
                        >
                          <Svg
                            viewBox="0 0 512 512"
                            width="14"
                            height="14"
                            preserveAspectRatio="xMidYMid meet"
                          >
                            <G
                              transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                              fill={secondaryColor || "#134f43"}
                              stroke="none"
                            >
                              <Path d="M665 4455 l-25 -24 0 -1509 c0 -1471 0 -1510 19 -1533 l19 -24 604 -6 c673 -6 684 -7 898 -78 63 -22 157 -59 208 -84 l92 -44 0 1569 0 1569 -76 35 c-160 74 -382 133 -566 149 l-78 7 0 -930 c0 -512 -3 -938 -6 -947 -7 -18 -55 -45 -81 -45 -9 0 -66 32 -125 71 l-108 72 -108 -72 c-59 -39 -116 -71 -125 -71 -26 0 -74 27 -81 45 -3 9 -6 435 -6 946 l0 929 -215 0 c-216 0 -216 0 -240 -25z" />
                              <Path d="M3265 4473 c-163 -15 -369 -69 -521 -136 l-99 -43 -3 -1572 -2 -1572 88 44 c160 80 338 134 522 156 48 6 320 10 633 10 l548 0 24 25 25 24 0 1511 0 1511 -25 24 -24 25 -563 -2 c-310 -1 -581 -3 -603 -5z m735 -1193 l0 -80 -480 0 -480 0 0 80 0 80 480 0 480 0 0 -80z m-310 -320 l0 -80 -325 0 -325 0 0 80 0 80 325 0 325 0 0 -80z m310 -320 l0 -80 -480 0 -480 0 0 80 0 80 480 0 480 0 0 -80z m-310 -320 l0 -80 -325 0 -325 0 0 80 0 80 325 0 325 0 0 -80z m310 -320 l0 -80 -480 0 -480 0 0 80 0 80 480 0 480 0 0 -80z" />
                              <Path d="M265 4135 l-25 -24 0 -1631 0 -1631 25 -24 24 -25 2271 0 2271 0 24 25 25 24 0 1631 0 1631 -25 24 c-22 23 -32 25 -120 25 l-95 0 0 -1376 c0 -1026 -3 -1387 -12 -1416 -15 -49 -76 -120 -125 -144 -36 -18 -78 -19 -653 -25 -572 -5 -621 -7 -705 -26 -133 -31 -204 -56 -370 -136 -139 -67 -155 -72 -215 -72 -59 0 -76 5 -170 52 -176 87 -284 125 -450 159 -73 15 -168 18 -691 23 l-606 6 -49 30 c-30 19 -60 49 -79 79 l-30 49 -3 1399 -2 1398 -96 0 c-87 0 -97 -2 -119 -25z" />
                            </G>
                          </Svg>
                        </View>

                        <Text style={dynamicStyles.heading}>
                          {section.title}
                        </Text>
                      </View>
                      {firstFew}
                    </View>
                    {remaining && <View wrap>{remaining}</View>}
                  </View>
                );
              })}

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

export default Five;
