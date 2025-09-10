import "../../Sections/dangerously.css";

const CustomSection = ({
    sections = [],
    sectionClassName = "",
    capitalizationMode,
    titleClassName = "",
    descriptionClassName = "",
    containerClassName = "",
    subheadingSize = "14px", 
    descriptionSize = "12px",
    lineHeight,

  }) => {
    console.log("Custom Sections Rendered:", sections);
  
    if (!sections || sections.length === 0) {
      console.log("No items in custom sections");
      return (
        <p className="text-gray-500 italic">No custom sections added yet.</p>
      );
    }
  
    return (
      <section className={sectionClassName}>
        {sections.map((section, index) => (
          <div key={index} className={containerClassName}>
          
            <div
             style={{ fontSize: descriptionSize,
              "--description-line-height": lineHeight || "1.5"
              }}
              className={`${descriptionClassName} experience-description`}
              dangerouslySetInnerHTML={{
                __html: section.description?.trim()
                  ? section.description
                  : "<p class='text-gray-400'>No description provided.</p>",
              }}
            />
          </div>
        ))}
      </section>
    );
  };
  
  
  export default CustomSection;
  