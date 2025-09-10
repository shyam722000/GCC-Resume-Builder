import React, { useRef, useContext, useEffect } from "react";
import { useReactToPrint } from "react-to-print";
import ResumeTemplates from "../../Pages/Templates/ResumeTemplates";
import "./resumepreview.css";
import { ResumeContext } from "../../context/ResumeContext";

const ResumePreview = ({ selectedTemplate }) => {
  const { resumeData } = useContext(ResumeContext);
  const resumeRef = useRef(null);

  useEffect(() => {
    console.log("🟢 ResumePreview - Resume Data:", resumeData);
  }, [resumeData]);

  if (!resumeData || Object.keys(resumeData).length === 0) {
    return <p>Loading resume...</p>;
  }

  const handleDownload = useReactToPrint({
    content: () => resumeRef.current,
  });

  return (
    <div>
      <button onClick={handleDownload}>Download PDF</button>
      <div ref={resumeRef}>
        <ResumeTemplates 
          ref={resumeRef} 
          selectedTemplate={selectedTemplate} 
          pageBreak={true} 
        />
      </div>
    </div>
  );
};

export default ResumePreview;
