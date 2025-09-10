import React, { useRef ,useContext} from 'react';
import Header from '../../Sections/Header/Header';
import { ResumeContext } from "../../../../context/ResumeContext";

function Janedorris(
    {
         capitalizationMode,
  selectedFontSize,
  selectedDateFormat,
  iconStyle,
  profileImage
    }
) {
    const resumeRef = useRef(null);
    const { resumeData, selectedColor, selectedFont } = useContext(ResumeContext);


    return (
        <>
            <div
                id="janedorrisContainer"
                ref={resumeRef}
                className="janedorris-template flex bg-white p-2 overflow-hidden w-full min-h-screen text-left"
                style={{
                    "--primary-color": selectedColor,
                    fontFamily: selectedFont,
                }}
            >

                <div className="resume-section">
                    <Header 
                    firstName={resumeData.firstName}
                    lastName={resumeData.lastName}
                    jobTitle={resumeData.jobTitle}
                    website={resumeData.website}
                    selectedColor={selectedColor}
              
                    className="w-full h-full flex flex-col text-left justify-center"
                    contactClassName="w-full h-full flex flex-col space-y-1"
                    capitalizationMode={capitalizationMode}
                    />

                       
                </div>



            </div>
        </>
    );
}

export default Janedorris;
