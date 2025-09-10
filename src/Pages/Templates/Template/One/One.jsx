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
  G,
  Path,
  Rect,
  Image,
} from "@react-pdf/renderer";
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
  renderLanguages,
  renderHobbies,
  renderPersonalDetails,
  renderStyledTextSegments,
  renderStyledTextSegmentsForAwards,
} from "../../../../utils/Renderfnuctions";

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

const One = () => {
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
    primaryColor = "#394244",
    secondaryColor = "#22405c",
    capitalizationMode = "none",
    selectedFont = "Poppins",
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

  const dynamicStyles = StyleSheet.create({
    page: {
      flexDirection: "row",
      width: "100%",
      size: "A4",
      position: "relative",
    },
    mainContent: {
      width: "66%",
      paddingLeft: 35,
      paddingRight: 25,
      lineHeight: 1.5,
      color: "#394244",
      backgroundColor: "white",
      fontFamily: selectedFont || "Poppins",
    },
    sidebar: {
      position: "absolute",
      right: 0,
      top: 0,
      bottom: 0,
      width: "36%",
      backgroundColor: secondaryColor || "#22405c",
      paddingLeft: 40,
      paddingRight: 35,
      fontFamily: selectedFont || "Poppins",
    },
    spacer: {
      height: 30,
    },
    section: {
      marginBottom: 15,
    },
    headerSummaryWrapper: {
      height: 95,
      flexDirection: "column",
      justifyContent: "flex-start",
    },
    heading: {
      fontSize: 5 + selectedFontSize,
      fontWeight: "400",
      marginBottom: 5,
      paddingBottom: 0,
      lineHeight: 1.5,
      borderBottomWidth: 1,
      borderColor: "#D3D3D3",
      textTransform:
        capitalizationMode === "uppercase"
          ? "uppercase"
          : capitalizationMode === "capitalize"
          ? "capitalize"
          : "none",
    },
    sidebarHeading: {
      fontSize: 5 + selectedFontSize,
      fontWeight: "400",
      marginBottom: 5,
      paddingBottom: 0,
      lineHeight: 1.5,
      color: "#FFFFFF",
      borderColor: "#949494",
      borderBottomWidth: 1,
      textTransform:
        capitalizationMode === "uppercase"
          ? "uppercase"
          : capitalizationMode === "capitalize"
          ? "capitalize"
          : "none",
    },
    sidebarText: {
      fontSize: 1 + selectedFontSize,
      color: "#FFFFFF",
      lineHeight: lineHeight,
    },
    sidebarBullet: {
      fontSize: 1 + selectedFontSize,
      color: "#FFFFFF",
      marginRight: 5,
      lineHeight: lineHeight,
    },
    sidebarListNumber: {
      fontSize: 1 + selectedFontSize,
      color: "#FFFFFF",
      marginRight: 5,
      lineHeight: lineHeight,
    },
    sidebarDescription: {
      fontSize: 1 + selectedFontSize,
      color: "#FFFFFF",
      marginTop: 0,
      lineHeight: lineHeight,
      fontFamily: selectedFont || "Poppins",
    },
    languageRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      lineHeight: lineHeight,
    },
    languageName: {
      fontSize: 1 + selectedFontSize,
      color: "#FFFFFF",
      lineHeight: lineHeight,
    },
    languageProficiency: {
      fontSize: 1 + selectedFontSize,
      color: "#FFFFFF",
      width: "35%",
      lineHeight: lineHeight,
    },
    languageCircles: {
      flexDirection: "row",
      width: "40%",
      justifyContent: "flex-end",
      lineHeight: lineHeight,
    },
    summary: {
      fontSize: 1 + selectedFontSize,
      lineHeight: lineHeight,
    },
    experienceEntry: {},
    company: {
      fontSize: selectedSubheadingFontSize,
      fontWeight: 500,
      lineHeight: lineHeight,
      color: primaryColor ||  "#0096FF",
    },
    position: {
      fontSize: 4 + selectedFontSize,
      fontWeight: 400,
      lineHeight: lineHeight,
    },
    date: {
      fontSize: 1 + selectedFontSize,
      textAlign: "right",
      lineHeight: lineHeight,
    },
    label: {
      lineHeight: lineHeight,
      color: "#FFFFFF",
      fontWeight: "600",
      fontSize: 1 + selectedFontSize,
    },
    description: {
      fontSize: 1 + selectedFontSize,
      marginTop: 0,
      lineHeight: lineHeight,
      fontFamily: selectedFont || "Poppins",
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
    projectsheading: {
      fontSize: selectedSubheadingFontSize,
      fontWeight: 500,
      lineHeight: lineHeight,
      marginBottom: 4,
      color: primaryColor ||  "#0096FF",
    },
    qualification: {
      fontSize: selectedSubheadingFontSize,
      fontWeight: 500,
      lineHeight: lineHeight,
    },
    institute: {
      fontSize: 3 + selectedFontSize,
      color: primaryColor ||  "#0096FF",
      fontWeight: 400,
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
    },
  });

  const PdfDocument = (
    <Document>
      <Page size="A4" style={dynamicStyles.page} wrap>
        <View style={dynamicStyles.sidebar}>
          <View style={dynamicStyles.spacer} fixed />
          <View
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: 95,
            }}
          >
            {profileImageBase64 && (
              <Image
                source={{ uri: profileImageBase64 }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: 45,
                  objectFit: "cover",
                  maxWidth: 120,
                  maxHeight: 120,
                }}
              />
            )}
          </View>

          {resumeData.awards &&
            resumeData.awards.blocks &&
            resumeData.awards.blocks.some(
              (block) => block.text && block.text.trim() !== ""
            ) && (
              <View style={dynamicStyles.section}>
                <Text style={dynamicStyles.sidebarHeading}>
                  Key Achievements
                </Text>
                {renderDraftContentForAwards(
                  JSON.stringify(resumeData.awards),
                  dynamicStyles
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
                  <Text style={dynamicStyles.sidebarHeading}>Skills</Text>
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
                typeof lang.language === "string" && lang.language.trim() !== ""
            ) && (
              <View style={dynamicStyles.section} wrap={false}>
                <Text style={dynamicStyles.sidebarHeading}>Languages</Text>
                {renderLanguages(resumeData.languages, dynamicStyles)}
              </View>
            )}

          {Array.isArray(hobbies) && hobbies.length > 0 ? (
            <View style={dynamicStyles.section} wrap={false}>
              <Text style={dynamicStyles.sidebarHeading}>Hobbies</Text>
              {renderHobbies(hobbies, dynamicStyles)}
            </View>
          ) : null}

          {(dateOfBirth ||
            nationality ||
            maritalStatus ||
            visaStatus ||
            gender ||
            religion ||
            passport ||
            other) && (
            <View style={dynamicStyles.section} wrap={false}>
              <Text style={dynamicStyles.sidebarHeading}>Personal Details</Text>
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

        <View style={dynamicStyles.mainContent} wrap>
          <View style={dynamicStyles.spacer} fixed />
          <View style={dynamicStyles.headerSummaryWrapper}>
            <Text
              style={{
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1,
                marginBottom: 4,
                alignItems: "center",
                fontFamily: selectedFont || "Poppins",
                textTransform:
                  capitalizationMode === "uppercase"
                    ? "uppercase"
                    : capitalizationMode === "capitalize"
                    ? "capitalize"
                    : "none",
              }}
            >
              {resumeData.firstName} {resumeData.lastName}
            </Text>
            <Text
              style={{
                fontSize: 5 + selectedFontSize,
                color: primaryColor ||  "#0096FF",
                marginBottom: 10,
                lineHeight: 1,
                fontWeight: 400,
              }}
            >
              {resumeData.jobTitle}
            </Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                marginBottom: 12,
                lineHeight: lineHeight,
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
                    lineHeight: 1 + lineHeight,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      marginRight: 6,
                      lineHeight: 0.1 + lineHeight,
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
                        fontSize: 1 + selectedFontSize,
                        color: "#515658",
                        lineHeight: 0.1 + lineHeight,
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
                      fontSize: 1 + selectedFontSize,
                      color: "#515658",
                      lineHeight: 0.1 + lineHeight,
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
                      fontSize: 1 + selectedFontSize,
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

              {typeof resumeData.linkedin === "string" &&
                resumeData.linkedin.trim() !== "" && (
                  <View
                    style={{
                      flexDirection: "row",
                      marginRight: 6,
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
                        fontSize: 1 + selectedFontSize,
                        color: "#515658",
                        lineHeight: 0.1 + lineHeight,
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
                        fontSize: 1 + selectedFontSize,
                        color: "#515658",
                        lineHeight: 0.1 + lineHeight,
                      }}
                    >
                      {resumeData.website.replace(/^https?:\/\//, "")}
                    </Text>
                  </View>
                )}
            </View>
          </View>
          {resumeData.profile && htmlToPlainText(resumeData.profile).trim() && (
            <View style={dynamicStyles.section} wrap>
              <Text style={dynamicStyles.heading}>Summary</Text>
              <Text style={dynamicStyles.summary}>
                {htmlToPlainText(resumeData.profile)}
              </Text>
            </View>
          )}

          {Array.isArray(resumeData.workExperience) &&
            resumeData.workExperience.length > 0 && (
              <View style={dynamicStyles.section}>
                <View wrap={false}>
                  <Text style={dynamicStyles.heading}>Experience</Text>
                  {resumeData.workExperience.length > 0 && (
                    <View
                      style={[dynamicStyles.experienceEntry, { marginBottom: 8 }]}
                      wrap={false}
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
                            lineHeight: lineHeight,
                          }}
                        >
                          <Text style={dynamicStyles.company}>{job.company}</Text>
                          <Text style={dynamicStyles.cityCountry}>{job.city}</Text>
                        </View>

                        <View wrap={false}>{firstFew}</View>
                      </View>
                      {remaining && <View wrap>{remaining}</View>}
                    </View>
                  );
                })}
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
                        <Text style={dynamicStyles.institute}>{edu.institute}</Text>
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

          {Array.isArray(resumeData.customSections) &&
            resumeData.customSections
              .filter((section) => !isCustomSectionEmpty(section))
              .length > 0 &&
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
                      <Text style={dynamicStyles.heading}>{section.title}</Text>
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
          backgroundColor: "white",
        }}
        showToolbar={false}
      >
        {PdfDocument}
      </PDFViewer>
    </div>
  );
};

export default One;