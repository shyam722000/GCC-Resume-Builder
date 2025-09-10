import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LandingPage.css";
import downloadicon from "../../IMAGES/download.png";
import ChooseReviews from "../ChoosePlan/ChooseReviews";
import GCCPlatforms from "../ChoosePlan/GCCPlatforms";
import FAQ from "../ChoosePlan/FAQ";
import { landingPageFAQs } from "../ChoosePlan/landingPageFAQs";
import Choose_Footer from "../ChoosePlan/Choose_Footer";
import WhyGoPremium from "../ChoosePlan/WhyGoPremium";
import landingpage from "../../IMAGES/Group89.jpg";
import SecondCareerSection from "../LandingPage/seondLast";
import Upgraderesume from "./Upgraderesume";
import Resumetips from "./Resumetips";
import imagegrp from "../../IMAGES/landing/imagegrp.png";
import GCCready from "./Gccready";
import Resumetemplateslanding from "./Resumetemplateslanding";
import logo from "../../IMAGES/logo/logo1.png";
import { FaArrowUp } from "react-icons/fa";
import Companies from "../ChoosePlan/Companies";

const LandingPage = () => {
  const navigate = useNavigate();
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleScroll = () => {
    if (window.scrollY > 300) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="landing-page-container">
      <div className="landing-page-section-1-main">
        <div className="landing-page-header">
          <img src={logo} alt="" />
        </div>

        <div className="landing-page-section-1">
          {/* <div className="landing-page-section-1-header">
            <div className="landing-page-section-1-header-box">
              <p>Fast</p>
            </div>
            <div className="landing-page-section-1-header-box">
              <p>Easy</p>
            </div>
            <div className="landing-page-section-1-header-box">
              <p>Affordable</p>
            </div>
            <div className="landing-page-section-1-header-box">
              <p>AI</p>
            </div>
            <div className="landing-page-section-1-header-box">
              <p>Resume</p>
            </div>
            <div className="landing-page-section-1-header-box">
              <p>Builder</p>
            </div>
            <div className="landing-page-section-1-header-box-download">
              <img src={downloadicon} alt="" />
              <p>Create Now</p>
            </div>
          </div> */}

          <div className="landing-page-section-1-body">
            <div className="landing-page-main">
              <div className="landing-page-body-left">
                <div className="landing-page-body-left-top">
                  <div className="landingpage-body-heding">
                    <p>Build a GCC</p>
                    <p> Resume in minutes</p>
                  </div>

                  <div className="landingpage-body-sub-content">
                    <p>
                      Easily create a professional, GCC-optimized resume with
                      our Al-powered writer, designed to help you stand out to
                      employers.
                    </p>
                  </div>

                  <div className="landing-page-body-advatages-boxes">
                    <div className="landing-page-body-advatages-top">
                      <div className="landing-page-body-advatages-box1">
                        <p>High Employer Visibility</p>
                      </div>
                      <div className="landing-page-body-advatages-box2">
                        <p>Get Shortlisted Faster </p>
                      </div>
                    </div>
                    <div className="landing-page-body-advatages-bottom">
                      <div className="landing-page-body-advatages-box3">
                        <p>ATS & Manual Screening Friendly</p>
                      </div>
                    </div>
                  </div>

                  <div className="landing-page-body-download-btn">
                    <button
                      className="Land_cta-button"
                      onClick={() => navigate("/signup")}
                    >
                      <img src={downloadicon} alt="" />
                      Create my resume
                    </button>
                  </div>
                </div>

                <div className="landing-page-left-footer">
                  <div className="landing-page-left-footer-top">
                    <img src={imagegrp} alt="" />
                  </div>
                  <p>GCCResumeBuilder.com is not affiliated with these companies.</p>
                </div>
              </div>

              <div className="landing-page-body-right">
                <img src={landingpage} alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="landing-page-section2">
          <Companies />
        </div>
        <div className="landing-page-section2">
          <ChooseReviews />
        </div>
        <div className="landing-page-section3">
          <GCCPlatforms />
        </div>
        <div className="landing-page-section4">
          <Upgraderesume />
        </div>
        <div className="landing-page-section5">
          <Resumetips />
        </div>
        <div className="landing-page-section6">
          <GCCready />
        </div>
        <div className="landing-page-section6">
          <Resumetemplateslanding />
        </div>
        <div className="landing-page-section7">
          <FAQ title="Frequently Asked Questions (FAQ's)" faqs={landingPageFAQs} />
        </div>
        <div className="landing-page-section8">
          <SecondCareerSection />
        </div>
        <div className="landing-page-section9">
          <Choose_Footer />
        </div>
      </div>

      {showScrollTop && (
        <button className="scroll-to-tops" onClick={scrollToTop}>
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default LandingPage;
