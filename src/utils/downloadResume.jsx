import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export const downloadResumeAsPDF = async (elementId, fileName = "resume.pdf") => {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Wait 500ms to ensure rendering
  
    const resumeElement = document.getElementById(elementId);
  
    if (!resumeElement) {
      console.error(`Element with id '${elementId}' not found.`);
      return;
    }
  
    const canvas = await html2canvas(resumeElement, {
      scale: 2,
      useCORS: true,
    });
  
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: [canvas.width, canvas.height],
    });
  
    pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
    pdf.save(fileName);
  };
  