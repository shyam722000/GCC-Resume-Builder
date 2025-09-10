import React, { useState } from "react";
import "./Signup.css";
import resumeimage from "../../IMAGES/landing/cv.jpg";
import signup_brand from "../../IMAGES/signup_brand.png";
import { Link } from "react-router-dom";
import google from "../../IMAGES/google.png";
import GlobalHeader from "../../components/Header/Header";
import axios from "axios";
import { baseUrl, register } from "../../utils/constants";
import { useNavigate } from "react-router-dom";
import one from "../../IMAGES/svgtopng/one.png";
import two from "../../IMAGES/svgtopng/two.png";
import three from "../../IMAGES/svgtopng/three.png";
import four from "../../IMAGES/svgtopng/four.png";
import five from "../../IMAGES/svgtopng/five.png";
import six from "../../IMAGES/svgtopng/six.png";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    console.log("Form Data:", formData);

    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log("try block");

      const response = await axios.post(baseUrl + register, {
        email: formData.email,
        password: formData.password,
        username: formData.fullName, // Backend expects 'username'
      });

      if (response.status === 201) {
        navigate("/LoginPage");
      }
    } catch (error) {
      console.log("catch block");
      console.error("Signup Error:", error);

      setError(
        error.response?.data?.detail || "Signup failed. Please try again."
      );
    }

    setLoading(false);
  };

  return (
    <div className="Signup_container">
      <GlobalHeader />

      <div className="Signup_content">
        {/* Left Side: Resume Preview */}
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
          <p className="logo-strip-note">*GCCResumeBuilder is not affiliated with these companies.</p>
        </div>

        {/* Right Side: Signup Form */}
        <div className="Signup_form">
          <div className="Signup_formHeader">
            <h2>Don't lose your work!</h2>
            <p>Create an account so we can save your CV.</p>
          </div>

          {/* Google Sign Up Button */}
          <button className="Signup_googleBtn">
            Sign up with Google
            <img src={google} alt="" className="google-icon" />
          </button>

          <div className="Signup_divider">
            <span>OR</span>
          </div>

          {/* Signup Form */}
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              className="Signup_input"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              className="Signup_input"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              className="Signup_input"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="Signup_btn" disabled={loading}>
              {loading ? "Signing up..." : "Save and next"}
            </button>
          </form>
          <Link to="/LoginPage">
            <p className="Signup_loginLink">Already have an account? Log in</p>
          </Link>

          {/* Footer Note */}
          <div className="Signup_footerNote">
            <div className="Signup_footer">
              <p>
                By sharing your email, you agree to receive transactional and
                marketing emails. You can opt out by accessing your account.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupForm;