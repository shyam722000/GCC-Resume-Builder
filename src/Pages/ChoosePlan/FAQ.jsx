import React, { useState } from "react";
import ReactMarkdown from "react-markdown"; // Import react-markdown
import "./FAQ.css";

const FAQ = ({ title = "Frequently Asked Questions", faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <div className="faq-content-main">
        <h2 className="faq-title">{title}</h2>
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <div className="faq-question" onClick={() => toggleFAQ(index)}>
              <span className={openIndex === index ? "active" : ""}>{faq.question}</span>
              <span className="faq-toggle">{openIndex === index ? "−" : "+"}</span>
            </div>
            {openIndex === index && (
              <div className="faq-answer">
                <ReactMarkdown>{faq.answer}</ReactMarkdown>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;