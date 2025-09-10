import React, { useEffect, useRef } from "react";
import "./ChoosePlan.css";
import testimage from "../../IMAGES/test.jpg";
import { Link, useLocation } from "react-router-dom";
import { MdOutlineImportContacts } from "react-icons/md";
import PricingPlans from "./PricingPlans";
import PaymentAndEmployers from "./PaymentAndEmployers";
import ChooseReviews from "./ChooseReviews";
import GCCPlatforms from "./GCCPlatforms";
import WhatYouGet from "./WhatYouGet";
import WhyGoPremium from "./WhyGoPremium";
import FAQ from "./FAQ";
import CareerSection from "./CareerSection";
import Choose_Footer from "./Choose_Footer";
import GlobalHeader from "../../components/Header/Header";
import { paymentPageFAQs } from "./paymentPageFAQs";

function ChoosePlan() {
  const location = useLocation();
  const pageRef = useRef(null);

  useEffect(() => {
    const scrollToTop = () => {
      if (pageRef.current) {
        pageRef.current.scrollIntoView({ behavior: "instant", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    };

    const rafId = requestAnimationFrame(scrollToTop);

    console.log(
      "ChoosePlan loaded with URL:",
      location.pathname + location.hash
    );

    return () => cancelAnimationFrame(rafId);
  }, [location]);

  return (
    <>
      <div className="Choose-payment-page" ref={pageRef}>
        <GlobalHeader noBg />
        <section className="Choose-pricing-intro">
          <div className="Choose-pricing-intro-content">
            <p className="Choose-pricing-intro-Textmain">
              Affordable simple pricing with one goal. To get you hired!
            </p>
            <div className="Choose-tags">
              <span>ATS & Manual Screening Friendly</span>
              <span>GCC-Optimized CV Builder</span>
              <span>Higher Selection Rates</span>
            </div>
          </div>
        </section>

        <PricingPlans />
        <PaymentAndEmployers />
        <ChooseReviews />
        <GCCPlatforms />
        <WhatYouGet />
        <WhyGoPremium />
        <FAQ title="Frequently Asked Questions (FAQ's)" faqs={paymentPageFAQs} />
        <CareerSection />
        <Choose_Footer />
      </div>
    </>
  );
}

export default ChoosePlan;
