import { format, parseISO, isValid } from "date-fns";
import { convertFromRaw } from "draft-js";
import { convertToHTML } from "draft-convert";
import "./DubaiExp.css";

const formatDate = (dateString, formatOption) => {
  if (!dateString || dateString.toLowerCase() === "present") return "Present";
  const date =
    typeof dateString === "string"
      ? parseISO(dateString)
      : new Date(dateString);
  if (!isValid(date)) return "Invalid Date";

  switch (formatOption) {
    case "dd/mm/yyyy":
      return format(date, "dd/MM/yyyy");
    case "mm/dd/yyyy":
      return format(date, "MM/dd/yyyy");
    case "yyyy/mm/dd":
      return format(date, "yyyy/MM/dd");
    case "mm-yyyy":
      return format(date, "MM-yyyy");
    case "yyyy":
      return format(date, "yyyy");
    default:
      return format(date, "yyyy-MM-dd");
  }
};

const Experience = ({
  workExperience,
  selectedDateFormat,
  selectedColor,
  className = "",
  companyClassName = "",
  positionClassName = "",
  capitalizationMode,
  positionCompanyContainerClassName = "",
  dateClassName = "",
  dateplaceContainerClassName = "",
  locationClassName = "",
  descriptionClassName = "",
  experienceContainerClassName = "",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  return (
    <section className={` ${className}`}>
      {workExperience && workExperience.length > 0 ? (
        workExperience.map((exp, index) => (
          <div
            key={exp.id}
            className={`relative ${
              index !== workExperience.length - 1 ? "mb-4" : ""
            }`}
            style={{ lineHeight: lineHeight || "1.5" }}
          >
            <div className="" style={{ backgroundColor: selectedColor }}></div>

            <div className={experienceContainerClassName}>
              <div className={positionCompanyContainerClassName}>
                <p
                  className={`  ${positionClassName}`}
                  style={{
                    fontSize: subheadingSize,
                    lineHeight: lineHeight || "1.5",
                  }}
                >
                  {exp.workposition}
                </p>
                <p
                  className={`${companyClassName}`}
                  style={{
                    color: selectedColor,
                    fontSize: descriptionSize,
                    lineHeight: lineHeight || "1.5",
                  }}
                >
                  {exp.company}
                </p>
              </div>

              <div className={dateplaceContainerClassName}>
                <p
                  className={`  ${dateClassName}`}
                  style={{ fontSize: descriptionSize }}
                >
                  {formatDate(exp.startYear, selectedDateFormat)} -{" "}
                  {exp.endYear
                    ? formatDate(exp.endYear, selectedDateFormat)
                    : "Present"}
                </p>
                <p
                  className={` ${locationClassName}`}
                  style={{ fontSize: descriptionSize }}
                >
                  {exp.city}, {exp.country}
                </p>
              </div>
            </div>
            <div
              className={`${descriptionClassName} experience-description`}
              style={{
                fontSize: descriptionSize,
                "--description-line-height": lineHeight || "1.5",
              }}
              dangerouslySetInnerHTML={{
                __html: exp.description?.trim()
                  ? exp.description
                  : "<p class='text-gray-400'>No description provided.</p>",
              }}
            />
          </div>
        ))
      ) : ( null
        // <p className="text-gray-500">No work experience added yet.</p>
      )}
    </section>
  );
};

export default Experience;
