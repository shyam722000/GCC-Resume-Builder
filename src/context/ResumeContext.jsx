import React, { createContext, useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export const ResumeContext = createContext();

export const ResumeProvider = ({ children }) => {
  const storedData = localStorage.getItem("resumeData");
  const storedTemplate =
    localStorage.getItem("selectedTemplate") || "template1";
  const storedPrimaryColor = localStorage.getItem("primaryColor") || "#394244";
  const storedSecondaryColor = localStorage.getItem("secondaryColor") || "#22405c";
  const storedCapitalization =
    localStorage.getItem("capitalizationMode") || "normal";
  const storedFont = localStorage.getItem("selectedFont") || "Arial";

  const storedProfileImg = localStorage.getItem("profileImg");
  const storedDateFormat =
    localStorage.getItem("selectedDateFormat") || "MM/DD/YYYY";
  const storedIconStyle = localStorage.getItem("iconStyle") || "default";
  const storedFontSize =
    parseFloat(localStorage.getItem("selectedFontSize")) || 7;
  const storedLineHeight = parseFloat(localStorage.getItem("lineHeight"));
  const initialLineHeight = !isNaN(storedLineHeight) ? storedLineHeight : 1.2;
  const storedSubheadingFontSize =
    parseFloat(localStorage.getItem("selectedSubheadingFontSize")) || 10;

  const [resumeData, setResumeData] = useState(
    storedData
      ? JSON.parse(storedData)
      : {
          lineHeight: initialLineHeight,
          selectedTemplate: "",
          primaryColor: storedPrimaryColor,
          secondaryColor: storedSecondaryColor,
          capitalizationMode: storedCapitalization,
          selectedFont: storedFont,
          selectedFontSize: storedFontSize,
          selectedSubheadingFontSize: storedSubheadingFontSize,
          selectedDateFormat: storedDateFormat,
          iconStyle: storedIconStyle,
          profileImg: storedProfileImg || "",
          firstName: "",
          lastName: "",
          jobTitle: "",
          email: "",
          phone: "",
          linkedin: "",
          website: [],
          profile: "",
          workExperience: [],
          education: [],
          skills: [],
          languages: [],
          hobbies: [],
          certifications: { blocks: [], entityMap: {} },
          customSections: [],
          projects: [],
          awards: { blocks: [], entityMap: {} },
          dateOfBirth: "",
          nationality: "",
          maritalStatus: "",
          visaStatus: "",
          gender: "",
          religion: "",
          passport: "",
          other: "",
          country: "",
          city: "",
          postalCode: "",
        }
  );

  useEffect(() => {
    localStorage.setItem("resumeData", JSON.stringify(resumeData));
    localStorage.setItem("selectedTemplate", resumeData.selectedTemplate);
    localStorage.setItem("lineHeight", resumeData.lineHeight);
    if (resumeData.primaryColor)
      localStorage.setItem("primaryColor", resumeData.primaryColor);
    if (resumeData.secondaryColor)
      localStorage.setItem("secondaryColor", resumeData.secondaryColor);
    if (resumeData.capitalizationMode)
      localStorage.setItem("capitalizationMode", resumeData.capitalizationMode);
    if (resumeData.iconStyle)
      localStorage.setItem("iconStyle", resumeData.iconStyle);
    localStorage.setItem("selectedFontSize", resumeData.selectedFontSize);
    localStorage.setItem("selectedDateFormat", resumeData.selectedDateFormat);
    if (resumeData.profileImg) {
      localStorage.setItem("profileImg", resumeData.profileImg);
    }
    if (resumeData.selectedFontSize)
      localStorage.setItem("selectedFontSize", resumeData.selectedFontSize);
    if (resumeData.selectedFont) {
      localStorage.setItem("selectedFont", resumeData.selectedFont);
    }
  }, [resumeData]);

  const updateProfileImage = (imageBase64) => {
    setResumeData((prev) => ({
      ...prev,
      profileImg: imageBase64,
    }));
    localStorage.setItem("profileImg", imageBase64);
  };

  const updateLineHeight = (newLineHeight) => {
    const parsedValue = parseFloat(newLineHeight);
    if (!isNaN(parsedValue) && parsedValue >= 1 && parsedValue <= 3) {
      setResumeData((prevData) => ({
        ...prevData,
        lineHeight: parsedValue,
      }));
      localStorage.setItem("lineHeight", String(parsedValue));
    } else {
      console.warn("Invalid lineHeight value:", newLineHeight);
    }
  };

  const updateIconStyle = (style) => {
    setResumeData((prev) => ({
      ...prev,
      iconStyle: style,
    }));
  };

  const updateSelectedDateFormat = (format) => {
    setResumeData((prev) => ({
      ...prev,
      selectedDateFormat: format,
    }));
  };

  const updateFontSize = (type = "normal", size) => {
    setResumeData((prev) => {
      const updatedData = {
        ...prev,
        selectedFontSize: type === "normal" ? size : prev.selectedFontSize,
        selectedSubheadingFontSize:
          type === "subheading" ? size : prev.selectedSubheadingFontSize,
      };
      localStorage.setItem("selectedFontSize", updatedData.selectedFontSize);
      localStorage.setItem(
        "selectedSubheadingFontSize",
        updatedData.selectedSubheadingFontSize
      );
      localStorage.setItem("resumeData", JSON.stringify(updatedData));
      return updatedData;
    });
  };

  const updateSelectedFont = (font) => {
    setResumeData((prev) => ({
      ...prev,
      selectedFont: font,
    }));
  };

  const updateCapitalizationMode = (mode) => {
    setResumeData((prev) => ({
      ...prev,
      capitalizationMode: mode,
    }));
    localStorage.setItem("capitalizationMode", mode);
  };

  const updateSelectedColors = (primaryColor, secondaryColor) => {
    setResumeData((prev) => ({
      ...prev,
      primaryColor,
      secondaryColor,
    }));
  };

  const updateCertifications = (newCertifications) => {
    setResumeData((prev) => ({
      ...prev,
      certifications:
        newCertifications && typeof newCertifications === "object"
          ? newCertifications
          : { blocks: [], entityMap: {} },
    }));
  };

  const updateSkills = (newSkills) => {
    try {
      const parsedSkills =
        typeof newSkills === "string" ? JSON.parse(newSkills) : newSkills;
      setResumeData((prev) => ({
        ...prev,
        skills: parsedSkills,
      }));
      localStorage.setItem(
        "resumeData",
        JSON.stringify({ ...resumeData, skills: parsedSkills })
      );
    } catch (error) {
      console.error("Error updating skills:", error);
    }
  };

  const updateAwards = (newAwards) => {
    setResumeData((prev) => ({
      ...prev,
      awards:
        newAwards && typeof newAwards === "object"
          ? newAwards
          : { blocks: [], entityMap: {} },
    }));
  };

  const updateHobbies = (newHobbies) => {
    setResumeData((prev) => ({
      ...prev,
      hobbies: Array.isArray(newHobbies) ? newHobbies : [],
    }));
  };

  const updateWebsitescontext = (newWebsites) => {
    setResumeData((prev) => ({
      ...prev,
      websites: newWebsites,
    }));
  };

  const updateCustomSectionsContext = (updatedSections) => {
    setResumeData((prev) => ({
      ...prev,
      customSections: updatedSections,
    }));
  };

  const updateProjectsContext = (updatedProjects) => {
    setResumeData((prevData) => ({
      ...prevData,
      projects: updatedProjects,
    }));
  };

  const updateLanguages = (newLanguages) => {
    setResumeData((prev) => ({
      ...prev,
      languages: newLanguages,
    }));
  };

  const addWorkExperience = (newJob) => {
    const jobWithId = {
      ...newJob,
      id: uuidv4(),
      description: newJob.description || "",
    };
    setResumeData((prev) => ({
      ...prev,
      workExperience: Array.isArray(prev.workExperience)
        ? [...prev.workExperience, jobWithId]
        : [jobWithId],
    }));
  };

  const editWorkExperience = (updatedJob) => {
    setResumeData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.map((job) =>
        job.id === updatedJob.id ? { ...updatedJob } : job
      ),
    }));
  };

  const deleteWorkExperience = (jobId) => {
    setResumeData((prev) => ({
      ...prev,
      workExperience: prev.workExperience.filter((job) => job.id !== jobId),
    }));
  };

  const addEducation = (newEducation) => {
    const educationWithId = { ...newEducation, id: uuidv4() };
    setResumeData((prev) => ({
      ...prev,
      education: Array.isArray(prev.education)
        ? [...prev.education, educationWithId]
        : [educationWithId],
    }));
  };

  const editEducation = (updatedEducation) => {
    setResumeData((prev) => ({
      ...prev,
      education: Array.isArray(prev.education)
        ? prev.education.map((edu) =>
            edu.id === updatedEducation.id ? updatedEducation : edu
          )
        : [updatedEducation],
    }));
  };

  const deleteEducation = (educationId) => {
    setResumeData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== educationId),
    }));
  };

  const updateSelectedTemplate = (template) => {
    setResumeData((prev) => ({
      ...prev,
      selectedTemplate: template,
      lineHeight: 1.5,
    }));
    localStorage.setItem("selectedTemplate", template);
    localStorage.setItem("lineHeight", "1.5");
  };

  return (
    <ResumeContext.Provider
      value={{
        lineHeight: resumeData.lineHeight,
        updateLineHeight,
        selectedTemplate: resumeData.selectedTemplate,
        updateSelectedTemplate,
        resumeData,
        primaryColor: resumeData.primaryColor,
        secondaryColor: resumeData.secondaryColor,
        updateSelectedColors,
        capitalizationMode: resumeData.capitalizationMode,
        updateCapitalizationMode,
        selectedFont: resumeData.selectedFont,
        updateSelectedFont,
        selectedFontSize: resumeData.selectedFontSize,
        selectedSubheadingFontSize: resumeData.selectedSubheadingFontSize,
        updateFontSize,
        selectedDateFormat: resumeData.selectedDateFormat,
        updateSelectedDateFormat,
        iconStyle: resumeData.iconStyle,
        updateIconStyle,
        updateProfileImage,
        setResumeData,
        addWorkExperience,
        editWorkExperience,
        deleteWorkExperience,
        addEducation,
        editEducation,
        deleteEducation,
        updateSkills,
        updateLanguages,
        updateHobbies,
        updateAwards,
        updateCertifications,
        updateWebsitescontext,
        updateCustomSectionsContext,
        updateProjectsContext,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};