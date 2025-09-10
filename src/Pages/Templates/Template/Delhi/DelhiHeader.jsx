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
}) => {
  const isDarkColor = (color) => {
    if (!color) return false;
    const hex = color.replace("#", "");
    if (hex.length !== 6) return false;

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.5;
  };
  const jobTitleTextColor = isDarkColor(selectedColor) ? "#FFFFFF" : "#394244";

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
          <p className={jobTitleClassName} style={{ color: jobTitleTextColor }}>
            {jobTitle}
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className={`${contactClassName} `}>
        {phone && (
          <p className={`${contactIndividualClassName}`}>
            {iconStyle !== "none" && <RiPhoneFill className={iconClassName} />}
            {phone}
          </p>
        )}
        {email && (
          <p className={`${contactIndividualClassName} break-all`}>
            {iconStyle !== "none" && <RiMailFill className={iconClassName} />}
            {email}
          </p>
        )}
        {location && (
          <p className={`${contactIndividualClassName}`}>
            {iconStyle !== "none" && <RiMapPinFill className={iconClassName} />}
            {location}
          </p>
        )}
        {postalCode && (
          <p className={`${contactIndividualClassName}`}>
            {iconStyle !== "none" && <RiHashtag className={iconClassName} />}
            {postalCode}
          </p>
        )}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${contactIndividualClassName} hover:underline break-all`}
          >
            {iconStyle !== "none" && (
              <RiLinkedinBoxFill className={iconClassName} />
            )}
            {linkedin}
          </a>
        )}
        {website && (
          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className={`${contactIndividualClassName} hover:underline break-all`}
          >
            {iconStyle !== "none" && <RiGlobalFill className={iconClassName} />}
            {website}
          </a>
        )}
      </div>
    </header>
  );
};

export default Header;
