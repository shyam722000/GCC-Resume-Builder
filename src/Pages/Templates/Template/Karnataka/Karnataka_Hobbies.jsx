const Hobbies = ({
  hobbies = [],
  capitalizationMode,
  sectionClassName = "",
  titleClassName = "text-lg font-bold",
  hobbyItemClassName = "text-[12px] leading-snug text-[#394244]",
  subheadingSize = "14px",
  descriptionSize = "12px",
  lineHeight,
}) => {
  if (!hobbies || hobbies.length === 0) {
    return <p className="text-gray-500 italic">No hobbies added yet.</p>;
  }

  return (
    <section className={` ${sectionClassName}`}>
      <div
        className="flex flex-wrap gap-x-5 gap-y-2"
        style={{ fontSize: descriptionSize, lineHeight: lineHeight || "1.5"  }}
      >
        {hobbies.map((hobby, index) => (
          <span
          style={{ lineHeight: lineHeight || "1.5" }} 
            key={index}
            className={`flex items-center gap-1 before:content-['•'] before:text-[14px] before:mr-1 ${hobbyItemClassName}`}
          >
            {hobby}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Hobbies;
