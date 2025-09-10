import React from "react";
import "./Companies.css";
import { useNavigate } from "react-router-dom";
import c1 from "../../IMAGES/landing/Company/c1.png"; 
import c2 from "../../IMAGES/landing/Company/c2.png"; 
import c3 from "../../IMAGES/landing/Company/c3.png"; 
import c4 from "../../IMAGES/landing/Company/c4.png"; 
import c5 from "../../IMAGES/landing/Company/c5.png"; 
import c6 from "../../IMAGES/landing/Company/c6.png"; 
import c7 from "../../IMAGES/landing/Company/c7.png"; 

function Companies() {
  const navigate = useNavigate();
  const images = [c1, c2, c3, c4, c5, c6, c7];
  const altTexts = [
    "TalentRecruit",
    "Zoho Recruit",
    "Apploi",
    "Remote",
    "Workable",
    "GoHire",
    "Hireology"
  ];

  return (
    <section className="cmp_gcc-platforms">
      <div className="cmp_gcc-container">
        <div className="cmp_gcc-text">
          <p>
            Breaking through mainstream ATS. Unlocking real opportunities in the GCC
          </p>
        </div>
        <div className="cmp_gcc-content">
          <div className="marquee">
            {/* First set of images */}
            {images.map((img, index) => (
              <img key={`img-${index}`} src={img} alt={altTexts[index]} />
            ))}
            {/* Duplicate set of images for seamless looping */}
            {images.map((img, index) => (
              <img key={`img-dup-${index}`} src={img} alt={altTexts[index]} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Companies;