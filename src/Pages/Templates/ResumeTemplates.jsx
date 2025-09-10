// components/Templates/ResumeTemplates.js
import React, { useContext, useEffect } from "react";
import { ResumeContext } from "../../context/ResumeContext";
import One from "../Templates/Template/One/One";
import Two from "../Templates/Template/Two/Two";
import Three from "../Templates/Template/Three/Three";
import Four from "../Templates/Template/Four/Four";
import Five from "../Templates/Template/Five/Five";
// import KarnatakaTemplate from "../Templates/Template/Goa/Goa"

const ResumeTemplates = ({ isSmallPreview = false, pageBreak, resumeRef }) => {
  const { resumeData } = useContext(ResumeContext);
  const selectedTemplate = resumeData.selectedTemplate || "template1";

  useEffect(() => {
    console.log(
      " selectedTemplate:",
      selectedTemplate
    );
    console.log("✅ resumeData:", resumeData);
  }, [selectedTemplate, resumeData]);

  const templateComponents = {
    template1: One,
    template2: Two,
    template3: Three,
    template4: Four,
    template5: Five,
  };

  // KarnatakaTemplate

  const SelectedTemplateComponent = templateComponents[selectedTemplate] || One;

  return (
    <div className="resume-page">
      <SelectedTemplateComponent
        resumeData={resumeData}
        profileImage={resumeData.profileImg}
        selectedColor={resumeData.selectedColor}
        capitalizationMode={resumeData.capitalizationMode}
        selectedFont={resumeData.selectedFont}
        selectedFontSize={resumeData.selectedFontSize}
        selectedDateFormat={resumeData.selectedDateFormat}
        iconStyle={resumeData.iconStyle}
        selectedLineHeight={resumeData.lineHeight}
        pageBreak={pageBreak}
      />
    </div>
  );
};

export const getTemplatePdfDocument = (resumeData) => {
  const selectedTemplate = resumeData.selectedTemplate || "template1";
  const templateComponents = {
    template1: One,
    template2: Two,
    template3: Three,
    template4: Four,
    template5: Five,
  };

  const SelectedTemplateComponent = templateComponents[selectedTemplate] || One;
  return (
    <SelectedTemplateComponent
      resumeData={resumeData}
      profileImage={resumeData.profileImg}
      selectedColor={resumeData.selectedColor}
      capitalizationMode={resumeData.capitalizationMode}
      selectedFont={resumeData.selectedFont}
      selectedFontSize={resumeData.selectedFontSize}
      selectedDateFormat={resumeData.selectedDateFormat}
      iconStyle={resumeData.iconStyle}
      selectedLineHeight={resumeData.lineHeight}
      pageBreak={false}
    />
  );
};

export default ResumeTemplates;