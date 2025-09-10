import React from "react";
import { useReactToPrint } from "react-to-print";

const DownloadButton = ({ resumeRef }) => {
  const handleDownload = useReactToPrint({
    content: () => resumeRef.current,
    documentTitle: "Resume",
    onBeforePrint: () => console.log("Preparing to print..."),
    onAfterPrint: () => console.log("Printing completed."),
  });

  return (
    <button className="side-bar-second-section-download" onClick={handleDownload}>
      Download & Print
    </button>
  );
};

export default DownloadButton;
