import React from "react";
import "./PricingPlans.css";

import { Link } from "react-router-dom";


const PricingPlans = () => {
  return (
    <section className="Choose-plan_pricing-plans">
      <div className="Choose-plan_plan">
        <div className="Choose-plan_header Choose-plan_pro">
          <p className="Choose-plan_plan-title">PRO Plan</p>
          <span className="Choose-plan_plan-subtitle">Build 2 CV</span>
          <h2 className="Choose-plan_price">₹1000/-</h2>
          <p className="Choose-plan_price-subtext">₹500 per one CV</p>
          <p className="Choose-plan_description">
            One-time payment for GCC-ATS Optimized resume
          </p>
        </div>

        <ul className="Choose-plan_features">
        <li>
            ✔ ATS-Optimized Resumes
          </li>
          <li>
            ✔ GCC-Specific Templates 
          </li>
          <li>
            ✔ AI-Powered Content
          </li>
          <li>✔ Upload & Optimize </li>
          <li>
            ✔ Professional Summary Generator
          </li>
          <li>
            ✔ Effortless Work Experience Structuring
          </li>
          <li>
            ✔ Quick & Easy Resume Creation
          </li>
          <li>
            ✔ Multiple Format Downloads
          </li>
          <li>
            ✔ Manage Multiple CVs
          </li>
        </ul>

        <button className="Choose-plan_plan-button">PRO Plan</button>
      </div>

      {/* Offer Plan */}
      <div className="Choose-plan_plan Choose-plan_highlight">
        <div className="Choose-plan_header Choose-plan_offer">
          <p className="Choose-plan_plan-title-right">Offer Plan</p>
          <span className="Choose-plan_plan-subtitle-right">Build 1 CV</span>
          <h2 className="Choose-plan_price">₹150/-</h2>
        <p className="Choose-plan_price-subtext-right">
          One-time payment for GCC-ATS Optimized resume
        </p>
        <div className="Choose-plan_discount">
          Offer Valid Till end of July - <s>₹1100</s> - Save 72%
        </div>
        </div>
      
        <ul className="Choose-plan_features">
          <li>
            ✔ ATS-Optimized Resumes
          </li>
          <li>
            ✔ GCC-Specific Templates 
          </li>
          <li>
            ✔ AI-Powered Content
          </li>
          <li>✔ Upload & Optimize </li>
          <li>
            ✔ Professional Summary Generator
          </li>
          <li>
            ✔ Effortless Work Experience Structuring
          </li>
          <li>
            ✔ Quick & Easy Resume Creation
          </li>
          <li>
            ✔ Multiple Format Downloads
          </li>
          <li>
            ✔ Manage Multiple CVs
          </li>
        </ul>

        <Link to="/region-selection">
        <button className="Choose-plan_plan-button Choose-plan_highlight-btn">
          Get Offer Plan
        </button>
        </Link>

      </div>
    </section>
  );
};

export default PricingPlans;
