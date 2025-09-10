import React from "react";
import "../dangerously.css";

const Project = ({
  projects = [],
  selectedColor,
  sectionClassName = "",
  capitalizationMode,
  titleClassName = "text-2xl font-semibold mb-4",
  entryWrapperClassName = "mb-6",
  nameClassName = "text-lg font-semibold leading-tight",
  descriptionClassName = "text-sm text-gray-600 leading-snug",
  containerClassName = "grid grid-cols-[1fr_auto] gap-4",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  if (!projects || projects.length === 0) {
    console.log("no items in projects");

    return <p className="text-gray-500 italic">No projects added yet.</p>;
  }

  return (
    <section className={` ${sectionClassName}`}>
      {projects.map((project, index) => (
        <div key={index} className={entryWrapperClassName}>
          <div className={containerClassName}>
            <p
              className={nameClassName}
              style={{
                fontSize: subheadingSize,
                lineHeight: lineHeight || "1.5",
              }}
            >
              {project.name}
            </p>
          </div>
          <div
            style={{
              fontSize: descriptionSize,
              "--description-line-height": lineHeight || "1.5",
            }}
            className={`${descriptionClassName} experience-description`}
            dangerouslySetInnerHTML={{
              __html: project.description?.trim()
                ? project.description
                : "<p class='text-gray-400'>No description provided.</p>",
            }}
          />
        </div>
      ))}
    </section>
  );
};

export default Project;
