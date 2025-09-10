import React, { useState } from "react";
import "./AIPopup.css";
import { FaTimes } from "react-icons/fa";

const AIPopup = ({ isOpen, onClose, onComplete }) => {
  const [currentSection, setCurrentSection] = useState(1);
  const totalSections = 7;
  const progress = ((currentSection / totalSections) * 100).toFixed(0);
  const [responses, setResponses] = useState(Array(totalSections).fill(""));

  const handleNext = () => {
    if (currentSection < totalSections) {
      setCurrentSection(currentSection + 1);
    } else {
      // Check if at least 3 questions are answered (sections 2-7, responses[1] to [6])
      const answeredQuestions = responses
        .slice(1)
        .filter((response) => response.trim() !== "").length;
      if (answeredQuestions < 3) {
        // Find the first unanswered question in order
        let firstUnanswered = null;
        for (let section = 2; section <= 7; section++) {
          const index = section - 1;
          if (responses[index].trim() === "") {
            firstUnanswered = section;
            break;
          }
        }
        if (firstUnanswered) {
          setCurrentSection(firstUnanswered);
          alert("Please answer at least 3 questions before finishing.");
          return;
        }
      }
      // Proceed to complete
      onComplete(responses);
      onClose();
    }
  };

  const handleBack = () => {
    if (currentSection > 1) {
      setCurrentSection(currentSection - 1);
    }
  };

  const handleChange = (e) => {
    const newResponses = [...responses]; // Create a copy of responses array
    newResponses[currentSection - 1] = e.target.value; // Correct index
    setResponses(newResponses); // Update state
  };

  const handleSkip = () => {
    onClose(); // Close the popup when Skip is clicked
  };
  if (!isOpen) return null;

  return (
    <div className="aiPopupOverlay">
      <div className="aiPopup">
        <button className="aiPopupClose" onClick={onClose}>
          <FaTimes style={{ color: "#6d0eb2" }} />
        </button>

        <div className="aiPopupHeader">
          <button className="aiPoweredTag">✨ AI-powered Resume</button>
        </div>

        {currentSection === 1 && (
          <>
            <div className="aiPopupDescription">
              <h2 className="aiPopupTitle">
                Answer a few questions to build your experience description
              </h2>
            </div>
            <div className="aiPopupDescription">
              <p className="aiPopupDescriptionText">
                The following questions will help AI build the best experience
                description. You can edit the final version later.
              </p>
            </div>
          </>
        )}

        {currentSection === 2 && (
          <>
            <div className="aiPopupDescription">
              <h2 className="aiPopupTitle">
                “Tell us what you did on a typical day in this job.”
              </h2>
            </div>

            <div className="aiPopupHowToAnswer">
              {/* <h3 className="aiPopupSubheading">How to answer:</h3>
              <ul className="aiPopupBulletList">
                <li>Think about what you did on a daily basis.</li>
                <li>
                  Break it into simple tasks or duties, even if they seem
                  routine.
                </li>
                <li>
                  Use active verbs like <strong>“managed”</strong>,{" "}
                  <strong>“assisted”</strong>, <strong>“designed”</strong>,{" "}
                  <strong>“prepared”</strong>, or <strong>“supported.”</strong>
                </li>
              </ul> */}

              <h3 className="aiPopupSubheading">Example:</h3>
              <ul className="aiPopupExampleList">
                <li>
                  “Monitored postoperative patients, adjusted IV medications,
                  updated charts every 2 h.”
                </li>
                <li>
                  “Prepared monthly trial balances, reconciled 10+ bank
                  accounts, reviewed AP/AR aging.”
                </li>
                <li>
                  “Built React components, wrote REST APIs in Node.js, ran daily
                  stand-ups with team.”
                </li>
              </ul>
            </div>

            <textarea
              className="aiPopupTextarea"
              value={responses[1]}
              onChange={handleChange}
              placeholder="Type your response here..."
              autoFocus
            />
          </>
        )}

        {currentSection === 3 && (
          <>
            <div className="aiPopupDescription">
              <h2 className="aiPopupTitle">
                “Share any wins you’re proud of (numbers welcome!).”
              </h2>
            </div>

            <div className="aiPopupHowToAnswer">
              {/* <h3 className="aiPopupSubheading">How to answer:</h3>
              <ul className="aiPopupBulletList">
                <li>
                  Highlight results, even small ones, where your work made an
                  impact.
                </li>
                <li>
                  If possible, include numbers or examples to show success
                  (e.g., time saved, costs reduced, or goals met).
                </li>
                <li>
                  Mention projects you contributed to, even if they were part of
                  a team effort. <strong>Example:</strong>
                </li>
              </ul> */}

              <h3 className="aiPopupSubheading">Example:</h3>
              <ul className="aiPopupExampleList">
                <li>
                  “Cut average patient discharge time by 15 % using a new
                  bedside checklist.”
                </li>
                <li>
                  “Recovered AED 250 K in overpayments after ledger audit.”
                </li>
                <li>
                  “Reduced pageload time from 3.2 s to 1.1 s, improving
                  conversion rate 8 %.”
                </li>
              </ul>
            </div>

            <textarea
              className="aiPopupTextarea"
              value={responses[2]}
              onChange={handleChange}
              placeholder="Type your response here..."
              autoFocus
            />
          </>
        )}

        {currentSection === 4 && (
          <>
            <div className="aiPopupDescription">
              <h2 className="aiPopupTitle">
                “Which tools, software or methods did you use regularly?”
              </h2>
            </div>

            <div className="aiPopupHowToAnswer">
              {/* <h3 className="aiPopupSubheading">How to answer:</h3>
              <ul className="aiPopupBulletList">
                <li>
                  Recall moments when you solved problems, adapted to a new
                  task, or helped a team member.
                </li>
                <li>
                  Focus on actions you took and the positive outcome.{" "}
                  <strong>Example:</strong>
                </li>
              </ul> */}

              <h3 className="aiPopupSubheading">Example:</h3>
              <ul className="aiPopupExampleList">
                <li>“Meditech EHR, IV Smart Pumps, ACLS protocols.”</li>
                <li>“QuickBooks, MS Excel (Power Query), IFRS 15 rules.”</li>
                <li>“GitHub, Docker, PostgreSQL, Agile Scrum.”</li>
              </ul>
            </div>

            <textarea
              className="aiPopupTextarea"
              value={responses[3]}
              onChange={handleChange}
              placeholder="Type your response here..."
              autoFocus
            />
          </>
        )}

        {currentSection === 5 && (
          <>
            <div className="aiPopupDescription">
              <h2 className="aiPopupTitle">
                “How did your work help the company or its clients?”
              </h2>
            </div>

            <div className="aiPopupHowToAnswer">
              {/* <h3 className="aiPopupSubheading">How to answer:</h3>
              <ul className="aiPopupBulletList">
                <li>
                  Mention tools or software you used (even if they're common,
                  like Excel, Word, or email platforms).
                </li>
                <li>
                  Highlight soft skills (communication, teamwork, time
                  management) or technical skills you improved.{" "}
                  <strong>Example:</strong>
                </li>
              </ul> */}

              <h3 className="aiPopupSubheading">Example:</h3>
              <ul className="aiPopupExampleList">
                <li>
                  “Improved patient satisfaction scores, rising from 82 → 91.”
                </li>
                <li>
                  “Enabled faster month-end close, giving management real-time
                  P&L visibility.”
                </li>
                <li>
                  “Delivered bugfree releases, cutting customer support tickets
                  by 30 %.”
                </li>
              </ul>
            </div>

            <textarea
              className="aiPopupTextarea"
              value={responses[4]}
              onChange={handleChange}
              placeholder="Type your response here..."
              autoFocus
            />
          </>
        )}

        {currentSection === 6 && (
          <>
            <div className="aiPopupDescription">
              <h2 className="aiPopupTitle">
                “How many people did you lead or work closely with?”
              </h2>
            </div>

            <div className="aiPopupHowToAnswer">
              {/* <h3 className="aiPopupSubheading">How to answer:</h3>
              <ul className="aiPopupBulletList">
                <li>
                  Think about how your role helped the company, team, or
                  customers.
                </li>
                <li>
                  Mention specific outcomes like improving efficiency, saving
                  money, or increasing customer satisfaction.{" "}
                  <strong>Example:</strong>
                </li>
              </ul> */}

              <h3 className="aiPopupSubheading">Example:</h3>
              <ul className="aiPopupExampleList">
                <li>
                  “Coordinated with a ward team of 6 nurses and 2 residents.”
                </li>
                <li>
                  “Collaborated with a finance team of 4 and liaised with
                  external auditors.”
                </li>
                <li>“Worked with 5 developers, 1 QA, and a product owner.”</li>
              </ul>
            </div>

            <textarea
              className="aiPopupTextarea"
              value={responses[5]}
              onChange={handleChange}
              placeholder="Type your response here..."
              autoFocus
            />
          </>
        )}

        {currentSection === 7 && (
          <>
            <div className="aiPopupDescription">
              <h2 className="aiPopupTitle">
                “Describe a project or challenge you tackled.”
              </h2>
            </div>

            <div className="aiPopupHowToAnswer">
              {/* <h3 className="aiPopupSubheading">How to answer:</h3>
              <ul className="aiPopupBulletList">
                <li>
                  List any certifications, licenses, or formal training relevant to the job.
                </li>
                <li>
                  Include on-the-job training or workshops that enhanced your skills.
                </li>
                <li>
                  Mention the issuing organization or date if relevant.{" "}
                  <strong>Example:</strong>
                </li>
              </ul> */}

              <h3 className="aiPopupSubheading">Example:</h3>
              <ul className="aiPopupExampleList">
                <li>
                  “Led a cross-ward rollout of electronic MAR during peak flu
                  season.”
                </li>
                <li>
                  “Migrated legacy accounts to a new ERP without disrupting
                  payroll.”
                </li>
                <li>
                  “Refactored monolith into micro-services under a 6-week
                  deadline.”
                </li>
              </ul>
            </div>

            <textarea
              className="aiPopupTextarea"
              value={responses[6]}
              onChange={handleChange}
              placeholder="Type your response here..."
              autoFocus
            />
          </>
        )}

        <div className="aiPopupFooter">
          {currentSection > 1 && (
            <button className="aiPopupBack" onClick={handleBack}>
              Back
            </button>
          )}
          <div className="aiPopupButtons">
            <button className="aiPopupSkip" onClick={handleSkip}>
              Skip
            </button>
            <button className="aiPopupContinue" onClick={handleNext}>
              {currentSection === totalSections ? "Finish" : "Continue"}
            </button>
          </div>
        </div>

        <div className="aiPopupProgress">
          <span> ✅ {progress}% Completed</span>
          <div className="progressBar">
            <div
              className="progressFill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPopup;
