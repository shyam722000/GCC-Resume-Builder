import "../../Pages/Templates/Template/Tamilnad/resume.css";

const loadHtml2Pdf = async () => {
  if (!window.html2pdf) {
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";
    script.async = true;
    document.body.appendChild(script);

    await new Promise((resolve) => {
      script.onload = resolve;
    });
  }
  return window.html2pdf;
};

const waitForFonts = async () => {
  return document.fonts.ready;
};

const convertSvgToPng = async () => {
  const svgs = document.querySelectorAll("svg");
  for (const svg of svgs) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svg);

    const img = new Image();
    img.src = `data:image/svg+xml;base64,${btoa(svgStr)}`;

    await new Promise((resolve) => (img.onload = resolve));

    canvas.width = svg.clientWidth;
    canvas.height = svg.clientHeight;
    ctx.drawImage(img, 0, 0);

    const pngUrl = canvas.toDataURL("image/png");

    const imgElement = document.createElement("img");
    imgElement.src = pngUrl;
    imgElement.style.width = `${svg.clientWidth}px`;
    imgElement.style.height = `${svg.clientHeight}px`;

    svg.parentNode.replaceChild(imgElement, svg);
  }
};

const downloadResumePDF = async () => {
  await waitForFonts();
  await convertSvgToPng();

  const html2pdf = await loadHtml2Pdf();
  const resumeContainer = document.getElementById("resumeContainer");

  if (!resumeContainer) {
    console.error("Resume container not found");
    return;
  }

  console.log("resumeContainer:", resumeContainer);
  console.log("content:", resumeContainer.querySelector(".content"));

  html2pdf()
    .from(document.getElementById("resumeContainer"))
    .set({
      filename: "My_Resume.pdf",
      pagebreak: { mode: ["css", "legacy"], avoid: ".resume-section" },
      jsPDF: {
        format: "a4",
        orientation: "portrait",
        unit: "px",
        hotfixes: ["px_scaling"],
      },
      html2canvas: {
        useCORS: true,
        scale: 3,
        logging: false,
        dpi: 96,
      },
      // No margin here; rely on CSS padding
    })
    .save();
};

export default downloadResumePDF;
