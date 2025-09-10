import React from "react";
import "./WhatYouGet.css";
import pen from "../../IMAGES/payment/pen.png";

function WhatYouGet() {
  return (
    <section className="what-you-get">
      <div className="what-you-get-header">
        <h2>What you get with</h2>
        <div className="pen-container">
          <img src={pen} alt="" className="pen" />
          <p>GCC Resume Builder</p>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th className="left-column">Tools & Resources</th>
              <th className="middle-column">Other free tools</th>
              <th className="right-column">
                <p>GCC Resume Builder</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="item">
                <strong>Resume Builder</strong>
                <p>Access to resume builder premium tools</p>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
            <tr>
              <td className="item">
                <strong>Summary Generator</strong>
                <p>Build a concise summary in seconds with AI</p>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
            <tr>
              <td className="item">
                <strong>Experience Description Generator</strong>
                <p>
                  Generate your experience by answering a few questions & AI
                  writer will do the rest
                </p>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
            <tr>
              <td className="item">
                <strong>Skills Generator</strong>
                <p>Instantly add job-related skills to your resume</p>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
            <tr>
              <td className="item">
                <strong>AI Parser</strong>
                <p>
                Upload your resume to improve its ATS readiness
                </p>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
            <tr>
              <td className="item">
                <strong>GCC Optimized Resume Templates</strong>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
            <tr>
              <td className="item">
                <strong>Download in Multiple Formats</strong>
                <p>PDF, Word, and TXT</p>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
            <tr>
              <td className="item">
                <strong>Unlimited Downloads, Prints, and Edits</strong>
                <p>Customize and edit your resume for different jobs</p>
              </td>
              <td>--</td>
              <td>
                <span className="checkmark">&#10004;</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default WhatYouGet;
