import React from "react";

const Hobbies = ({
  hobbies = [],
  sectionClassName = "",
  hobbyItemClassName = "",
  hobbyItemContainere="",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  if (!hobbies || hobbies.length === 0) return null;

  return (
    <section className={` ${sectionClassName}`}>
      <ul className={`${hobbyItemContainere}`}>
        {hobbies.map((hobby, index) => (
          <li key={index} className={`${hobbyItemClassName}`}
          style={{ fontSize: descriptionSize,lineHeight: lineHeight || "1.5" }}
          >
            {hobby}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Hobbies;
