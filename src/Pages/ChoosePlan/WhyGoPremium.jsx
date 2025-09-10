import React from "react";
import "./WhyGoPremium.css";
import meter from "../../IMAGES/payment/meter.png";
import whygo1 from "../../IMAGES/payment/svgtopng/one.png";
import whygo2 from "../../IMAGES/payment/svgtopng/two.png";
import whygo3 from "../../IMAGES/payment/svgtopng/three.png";
import whygo4 from "../../IMAGES/payment/svgtopng/four.png";
import whygo5 from "../../IMAGES/payment/svgtopng/five.png";
import whygo6 from "../../IMAGES/payment/svgtopng/six.png";
import whygo7 from "../../IMAGES/payment/svgtopng/seven.png";
import whygo8 from "../../IMAGES/payment/svgtopng/eight.png";

function WhyGoPremium() {
  return (
    <section className="why-go-premium">
      <div className="premium-container">
        <h2>
          Why go{" "}
          <span className="premium-badge">
            <img src={meter} alt="aljs" /> premium
          </span>
        </h2>

        <p className="premium-subtext">
          Unlock advanced AI tools, premium templates, and exclusive features
          <br /> to supercharge your job search.
        </p>

        <div className="premium-features-grid">
          {/* Feature 1 */}
          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo1} className="premium-icon" />
            </div>

            <div className="premium-text-container">
              <h2>GCC Job Description-Trained AI</h2>
              <p>
                Our AI automatically crafts a tailored executive summary that
                aligns with GCC employers’ expectations. By analyzing regional
                job descriptions, it focuses on the specific skills,
                experiences, and keywords recruiters look for.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo2} className="premium-icon" />
            </div>
            <div className="premium-text-container">
              <h2>AI Resume Writer</h2>
              <p>
                Let AI write your resume for you. You can use our AI-powered
                resume builder to automatically generate your entire resume.
                Simply enter your job title, the job ad you’re replying to, and
                let artificial intelligence take care of the rest.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo3} className="premium-icon" />
            </div>
            <div className="premium-text-container">
              <h2>Optimized for GCC Job Portals</h2>
              <p>
                We design resumes based on successful candidates and platform
                requirements across LinkedIn, Bayt, Naukrigulf, and Dubizzle. By
                matching recruiter expectations and industry standards, you
                increase your visibility and improve hiring chances.
              </p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo4} className="premium-icon" />
            </div>
            <div className="premium-text-container">
              <h2>AI-Powered Job-Specific Keywords</h2>
              <p>
                Make your resume more impactful by integrating GCC-relevant job
                keywords. Our AI suggests industry-specific terms to increase
                your chances of getting noticed by employers.
              </p>
            </div>
          </div>

          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo5} className="premium-icon" />
            </div>
            <div className="premium-text-container">
              <h2>Quick, Step-by-Step Resume Creation</h2>
              <p>
                No need to juggle multiple forms or confusing layouts. Our
                guided process helps you build an optimized resume in minutes.
              </p>
            </div>
          </div>

          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo6} className="premium-icon" />
            </div>

            <div className="premium-text-container">
              <h2>Personalized Resume Suggestions</h2>
              <p>
                Not sure what to include? Our AI provides real-time suggestions
                based on your job title, experience level, and industry.
              </p>
            </div>
          </div>

          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo7} className="premium-icon" />
            </div>

            <div className="premium-text-container">
              <h2>ATS-GCC Approved Resume Templates</h2>
              <p>
                Our AI crafts a tailored executive summary aligned with GCC
                employers’ expectations, focusing on skills and keywords
                recruiters need.
              </p>
            </div>
          </div>

          <div className="premium-feature">
            <div className="premium-icon-container">
              <img src={whygo8} className="premium-icon" />
            </div>
            <div className="premium-text-container">
              <h2>One-Click Resume Customization</h2>
              <p>
                Easily modify sections, fonts, layouts, and colors to create a
                resume that matches your personality while staying ATS-friendly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyGoPremium;
