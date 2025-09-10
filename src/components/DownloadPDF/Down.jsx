import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";

const Resume = () => {
  const resumeRef = useRef();

  const handleDownloadPDF = useReactToPrint({
    content: () => resumeRef.current,
    documentTitle: "resume",
  });

  return (
    <div>
      {/* Resume Content */}
      <div ref={resumeRef} id="resumeContainer" style={{ padding: "20px", background: "#fff" }}>
        
      </div>

      {/* Download Button */}
      <button onClick={handleDownloadPDF}>Download PDF</button>
    </div>
  );
};

export default Resume;
