import React, { useState, useEffect } from "react";
import "../SignUp/Signup.css";
import resumeimage from "../../IMAGES/landing/cv.jpg";
import signup_brand from "../../IMAGES/signup_brand.png";
import { Link } from "react-router-dom";
import google from "../../IMAGES/google.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { baseUrl, login } from "../../utils/constants";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import GlobalHeader from "../../components/Header/Header";
import one from "../../IMAGES/svgtopng/one.png";
import two from "../../IMAGES/svgtopng/two.png";
import three from "../../IMAGES/svgtopng/three.png";
import four from "../../IMAGES/svgtopng/four.png";
import five from "../../IMAGES/svgtopng/five.png";
import six from "../../IMAGES/svgtopng/six.png";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post(baseUrl + login, formData);
      const { access, refresh, is_paid, payment_plan } = response.data;

      localStorage.setItem("access_token", access);
      localStorage.setItem("refresh_token", refresh);
      const staticUsername = "KrishanaPriya KP";
      localStorage.setItem("username", staticUsername);
      localStorage.setItem("is_paid", is_paid);
            localStorage.setItem("hideIntroTips", "false");

      const haveDashboard = true;

      if (payment_plan) {
        localStorage.setItem("payment_plan", payment_plan);
      }

      if (is_paid && haveDashboard) {
        navigate("/resume-dashboard");
      } else if (is_paid) {
        navigate("/region-selection");
      } else {
        navigate("/choose-plan");
      }
    } catch (error) {
      setError(error.response?.data?.detail || "Invalid credentials");
    }

    setLoading(false);
  };

  return (
    <div className="Signup_container">
      <GlobalHeader />

      <div className="Signup_content">
        <div className="Signup_resumePreview">
          <div className="Signup_resumePreviewHeader">
            <img src={resumeimage} alt="Resume Preview" />
          </div>

          <div className="logo-strip">
            <img src={one} alt="Logo 1" />
            <img src={two} alt="Logo 2" />
            <img src={three} alt="Logo 3" />
            <img src={four} alt="Logo 4" />
            <img src={five} alt="Logo 5" />
            <img src={six} alt="Logo 6" />
          </div>
          <p className="logo-strip-note">
            *GCCResumeBuilder is not affiliated with these companies.
          </p>
        </div>

        <div className="Signup_form">
          <div className="Signup_formHeader">
            <h2> Log in to your account</h2>
            <p>Access your saved CV and continue editing.</p>
          </div>

          <button className="Signup_googleBtn">
            Sign in with Google
            <img src={google} alt="" className="google-icon" />
          </button>

          <div className="Signup_divider">
            <span>OR</span>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="loginlabel">Email Address</label>
            <input
              type="email"
              name="email"
              className="Signup_input"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label className="loginlabel">Password</label>
            <div className="password-container">
              <input
                type={showPassword ? "text" : "password"} // Toggle input type
                name="password"
                className="Signup_input"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <span
                className="password-toggle-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {error && <p className="errdor-message">{error}</p>}

            <button type="submit" className="Signup_btn" disabled={loading}>
              {loading ? "Logging in..." : "Log in"}
            </button>
          </form>

          <Link to="/signup">
            <p className="Signup_loginLink">Don't have an account?Sign Up</p>
          </Link>

          <div className="Signup_footerNote">
            {/* <div className="Signup_brand">
              <img src={signup_brand} alt="PDPL Compliance" />
              <p>
                In conformity with United Arab Emirates Personal Data Protection
                Law.
              </p>
            </div> */}
            <div className="Signup_footer">
              <p>
                By logging in, you agree to receive transactional and marketing
                emails. You can opt out by accessing your account.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm