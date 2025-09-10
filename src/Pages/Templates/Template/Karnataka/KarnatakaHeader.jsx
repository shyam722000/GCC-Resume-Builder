import React from "react";
// import {
//   RiPhoneFill,
//   RiMailFill,
//   RiMapPinFill,
//   RiGlobalFill,
//   RiLinkedinBoxFill,
//   RiHashtag,
// } from "react-icons/ri";

import "@fortawesome/fontawesome-free/css/all.min.css";

const Header = ({
  firstName,
  lastName,
  jobTitle,
  phone,
  email,
  location,
  postalCode,
  linkedin,
  website,
  image,
  selectedColor,
  className,
  iconStyle,
  iconClassName,
  contactClassName = "space-y-1",
  contactIndividualClassName = "space-y-1",
  capitalizationMode,
  jobTitleClassName = "",
  jobTitleContainerClassName = "",
  jobTitleContainerStyle = {},
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  return (
    <header className={`  ${className}`}>
      {image && (
        <img
          src={image}
          alt={`${firstName} ${lastName}`}
          className="w-28 h-28 rounded-full object-cover border-2 border-gray-300 shadow-md "
        />
      )}

      <div>
        <h1
          className={` ${capitalizationMode}`}
          style={{ color: selectedColor }}
        >
          {firstName} {lastName}
        </h1>
        <div
          className={jobTitleContainerClassName}
          style={jobTitleContainerStyle}
        >
          <p className={jobTitleClassName}>{jobTitle}</p>
        </div>
      </div>

      {/* Contact Section */}
      <div
        className={`${contactClassName} `}
        style={{ fontSize: descriptionSize, lineHeight: lineHeight || "1.5" }}
      >
        {phone && (
          <p className={`${contactIndividualClassName}`}>
            {iconStyle !== "none" && (
              <i className={`fas fa-phone ${iconClassName}`}></i>
            )}{" "}
            {phone}
          </p>
        )}
        {email && (
          <p className={`${contactIndividualClassName} break-all`}>
            {iconStyle !== "none" && (
              <i className={`fas fa-envelope ${iconClassName}`}></i>
            )}{" "}
            {email}
          </p>
        )}
        {location && (
          <p className={`${contactIndividualClassName}`}>
            {iconStyle !== "none" && (
              <i className={`fas fa-map-marker-alt ${iconClassName}`}></i>
            )}{" "}
            {location}
          </p>
        )}
        {postalCode && (
          <p className={`${contactIndividualClassName}`}>
            {iconStyle !== "none" && (
              <i className={`fas fa-hashtag ${iconClassName}`}></i>
            )}{" "}
            {postalCode}
          </p>
        )}
        {linkedin && typeof linkedin === "string" && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${contactIndividualClassName} hover:underline break-all`}
          >
            {iconStyle !== "none" && (
              <i className={`fab fa-linkedin ${iconClassName}`}></i>
            )}
            {linkedin.replace(/(^\w+:|^)\/\//, "")}
          </a>
        )}
        {website && typeof website === "string" && (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className={`${contactIndividualClassName} hover:underline break-all`}
          >
            {iconStyle !== "none" && (
              <i className={`fas fa-globe ${iconClassName}`}></i>
            )}
            {website.replace(/(^\w+:|^)\/\//, "")}
          </a>
        )}
      </div>
    </header>
  );
};

export default Header;
