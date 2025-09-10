import React, { useState } from "react";
import axiosInstance from "../../utils/axiosinstance";
import { toast } from "react-toastify";
import { baseUrl, downloadResume } from "../../utils/constants";

import "../../Pages/Templates/Template/Tamilnad/resume.css";

const getCsrfToken = () => {
  return (
    document.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      ?.split("=")[1] || ""
  );
};

const handleServerPDF = async () => {
  try {
    const resumeContainer = document.getElementById("resumeContainer");
    if (!resumeContainer) throw new Error("Resume content not found");
    const clone = resumeContainer.cloneNode(true);

    const extractCSSText = () => {
      let cssText = "";
      Array.from(document.styleSheets).forEach((sheet) => {
        try {
          Array.from(sheet.cssRules).forEach((rule) => {
            cssText += rule.cssText + "\n";
          });
        } catch (e) {
          if (sheet.href) {
            cssText += `@import url('${sheet.href}');\n`;
          }
        }
      });
      cssText += `
        @page {
          margin-top: 5mm;
          margin-bottom: 5mm;
          margin-left: 10mm;
          margin-right: 10mm;
        }

        @page :first {
          margin-top: 0mm;
        }

        @media print {
          body {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
            width: 100% !important;
            height: auto !important;
          }

          .resume-container {
            box-shadow: none !important;
            transform: none !important;
            page-break-before: avoid !important;
            page-break-after: avoid !important;
            page-break-inside: avoid !important;
          }

          .avoid-break {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          .description-wrapper {
            page-break-inside: auto !important;
            break-inside: auto !important;
            orphans: 2;
            widows: 2;
          }

          .description-block {
            margin: 0;
            padding: 0;
            page-break-inside: auto !important;
            break-inside: auto !important;
          }

          img {
            max-width: 100% !important;
            height: auto !important;
            page-break-inside: avoid !important;
          }
        }

        body {
          background: white !important;
        }
      `;
      return cssText;
    };

    const cssText = extractCSSText();

    const fontFaceCSS = `
      @font-face {
        font-family: 'Roboto';
        font-style: normal;
        font-weight: 400;
        src: url(https://cdnjs.cloudflare.com/ajax/libs/fontsource-roboto/4.0.0/files/roboto-latin-400-normal.woff2) format('woff2');
      }
      
      :root {
        font-family: 'Roboto', system-ui, sans-serif !important;
      }
      
      @font-face {
        font-display: swap;
      }
    `;

    const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <style>
    ${cssText}
    ${fontFaceCSS}
  </style>
</head>
<body>
  ${clone.outerHTML}
  <script>
    window.addEventListener('load', () => {
      document.querySelector('.loading-overlay')?.remove();
    });
  </script>
</body>
</html>`;

    const tempWindow = window.open();
    tempWindow.document.write(htmlContent);
    tempWindow.document.close();

    const response = await axiosInstance.post(
      baseUrl + downloadResume,
      {
        html: htmlContent,
      },
      {
        headers: {
          "X-CSRFToken": getCsrfToken(),
          "Content-Type": "application/json",
        },
        responseType: "blob",
      }
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "resume.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("Download error:", error);
    const errorMessage =
      error.response?.data?.message || "PDF generation failed. Please try again.";
    toast.error(errorMessage);
  }
};

export default handleServerPDF;