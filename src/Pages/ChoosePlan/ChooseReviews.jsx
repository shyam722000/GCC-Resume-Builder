import React from "react";
import "./ChooseReviews.css";
import men from "../../IMAGES/men.png";
import women from "../../IMAGES/women.png";
import heart from "../../IMAGES/payment/heart.png";

const reviews = [
  {
    name: "Anisha R",
    role: "Marketing",
    rating: 4,
    review:
      "Honestly, I didn’t think building a resume could be this easy. Just answered a few questions and boom my resume was ready in like 15 minutes. Looks way better than anything I made on Word.",
    image: women,
    date: "22 April 2025",
  },
  {
    name: "Zain A",
    role: "Civil Engineer",
    rating: 5,
    review:
      "Clean UI. Fast process. ATS-friendly formatting. Does exactly what it promises.",
    date: "14 May 2025",
    image: men,
  },
  {
    name: "Hiba N",
    role: "Accountant",
    rating: 5,
    review:
      "The platform guides you step-by-step and makes sure your resume fits GCC hiring standards. What stood out was the way it automatically added industry relevant keywords. My resume now feels both professional and personalized.",
    image: women,
    date: "28 April 2025",
  },
  {
    name: "Imran Yusuf",
    role: "Sales Assistant",
    rating: 4,
    review:
      "I was struggling to get replies from companies. After using gccresumebuilder, I noticed a difference. The layout, the content it just looked more professional. The site even suggested skills based on my job! ",
    date: "11 May 2025",
    image: men,
  },
  {
    name: "Raniya",
    role: "Recent Graduate",
    rating: 5,
    review:
      "No stress, no confusion. Everything was so smooth. Plus, I could download my resume instantly. My cousin also used it and got short-listed in Qatar.",
    date: "19 April 2025",
    image: women,
  },
  {
    name: "Joseph D",
    role: "IT ",
    rating: 5,
    review:
      "I’ve used Canva and MS Word before, but they don’t match the GCC-specific layout this platform offers. For the first time, my resume actually passed the screening bots. Great tool.",
    date: "13 May 2025",
    image: men,
  },
  {
    name: "Farzana T",
    role: "Customer Support Executive",
    rating: 5,
    review:
      "I wish I had found this earlier. I wasted too much time with free templates that didn’t work. This site helped me finish my resume in under 20 minutes and gave me confidence to apply without hesitation.",
    date: "17 May 2025",
    image: women,
  },
  {
    name: "Rohit M",
    role: "Driver/Logistics Candidate",
    rating: 5,
    review:
      "Best resume builder for Dubai jobs. Clear, fast, and built for results. ",
    date: "21 May 2025",
    image: men,
  },
];


const ChooseReviews = () => {
  return (
    <div className="Choose-reviews-container">
      <div className="Choose-reviews-heading-container">
        <h2 className="Choose-reviews-heading-main">
          Job seekers{" "}
          <span className="Choose-highlight">
            <img src={heart} alt="" /> love our
          </span>
        </h2>
        <p className="choose-reviews-heading-subheading">Resume Builder</p>
      </div>
      <div className="Choose-reviews-scroll">
        {reviews.map((review, index) => (
          <div key={index} className="Choose-review-card">
            <div className="Choose-review-header">
              {/* <div className="Choose-review-img-container">
                <img
                  src={review.image}
                  alt="hhh"
                  className="Choose-review-img"
                />
              </div> */}
              <div className="reviewname-role">
                <p className="reviewname-role-name">{review.name}</p>
                <p className="reviewname-role-roles">{review.role}</p>
                <div className="Choose-review-stars">
                  {"⭐".repeat(review.rating)}{" "}
                  {review.rating < 5 ? "⭐".repeat(5 - review.rating) : ""}
                </div>
              </div>
            </div>

            <div className="Choose-review-text-container">
              <p className="Choose-review-text">{review.review}</p>
            </div>
            <div>
              <p className="Choose-review-date">{review.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseReviews;
