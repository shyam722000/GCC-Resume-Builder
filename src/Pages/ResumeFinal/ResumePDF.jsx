import React from "react";
import { useReactToPrint } from "react-to-print";

const ResumePDF = ({ resumeRef }) => {
  const handleDownloadPDF = useReactToPrint({
    content: () => resumeRef.current, // Use the passed ref
    documentTitle: "resume",
  });

  return (
    <div onClick={handleDownloadPDF} className="side-bar-second-section-download">
      <p>Download & Share</p>
    </div>
  );
};

export default ResumePDF;