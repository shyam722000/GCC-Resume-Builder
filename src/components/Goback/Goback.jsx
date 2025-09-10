
import React from 'react';

const GoBack = ({ sectionNumber, sectionName, onGoBack }) => {
  return (
    <div className="CvHead_headingsection">
      <p className="CvHeadgoback" onClick={onGoBack}>
        {"< Go Back"}
      </p>
      <div className="cvsectiontitle">
        <span className="sectionnumber">{sectionNumber}</span>
        <p className="cvsectionname">{sectionName}</p>
      </div>
    </div>
  );
};

export default GoBack;
