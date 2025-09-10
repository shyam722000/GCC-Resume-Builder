import React from "react";
import "./Choose_Footer.css";
import { FaInstagram, FaXTwitter, FaFacebookF } from "react-icons/fa6";
import { FaChevronDown } from "react-icons/fa";
import question from "../../IMAGES/payment/question.png";
import globe from "../../IMAGES/payment/globe.png";
import logo from "../../IMAGES/logo/svgtopng/one.png";
import { Link } from "react-router-dom";

const Choose_Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-headerline">
        <hr />
      </div>
      <div className="footer-top">
        <div className="footer-logo">
          <img src={logo} alt="Gcc resume builder logo" />
        </div>

        <div className="footer-links">
          <div className="footer-links-row">
            <a href="#">About us</a>
            <span className="separator">|</span>
            <a href="#">Terms & Conditions</a>
            <span className="separator">|</span>
            <a href="#">Privacy Policy</a>
          </div>
          <div className="footer-links-row">
            <Link to="/choose-plan">Pricing</Link>
            <span className="separator">|</span>
            <a href="#">Contact Us</a>
            <span className="separator">|</span>
            <a href="#">Feedback</a>
            <span className="separator">|</span>
            <a href="#">FAQ</a>
          </div>
          <div className="footer-social">
            <span>Follow us</span>
            <a
              href="https://www.instagram.com/resumebuilder_gcc?igsh=bXgwMGJvN2hlZXly"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
            <a
              href="https://x.com/gccresume?t=WpKKPSBdQcMWWGp6H1C2Gg&s=09"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaXTwitter />
            </a>
            <a
              href="https://www.facebook.com/share/1HKM7P88vd/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <span>GCCRESUMEBUILDER - Owned by MR ABU SWALIH</span>
        </div>

        <div className="footer-bottom-right">
          <div className="footer-bottom-right-content">
            <img src={question} alt="question" />
            <p>Help</p>
          </div>
          <div className="footer-bottom-right-content">
            <img src={globe} alt="globe" />
            <p>English - United States</p>
            <FaChevronDown className="chevron" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Choose_Footer;