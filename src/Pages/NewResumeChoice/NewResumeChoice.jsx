import React from 'react'
import './Newresumechoice.css'
import Header from '../../components/layout/Header'

function NewResumeChoice() {
  return (
    <>
    <div className="new-resume-choice-main">
       <Header/>
       


       {/* section 1 */}
       <div className="new-resume-section-1-main">
              <div className="new-resume-section-1-main-div">
                     <div className="new-resume-section-title">
                            <p>How would you like to start?</p>
                     </div>
                     <div className="new-resume-section-options">
                            <div className="new-resume-chice-upload">

                                   {/* <div className="new-resume-chice-time-saver-main">
                                          <div className="new-resume-chice-time-saver">
                                                 <p>Time Saver</p>
                                          </div>
                                   </div> */}
                                   <p className='new-resume-chice-upload-title'>Uplode your current resume</p>
                                   <p  className='new-resume-chice-upload-content'>We'll move everything to your new template.</p>
                            </div>
                            <div className="new-resume-chice-upload">
                            <p className='new-resume-chice-upload-title'>Build a new resume </p>
                            <p  className='new-resume-chice-upload-content'>We'll guide you through each section.</p>
                            </div>
                     </div>

                     <div className='new-resume-section-footer'>
                            <p>By clicking any of the above options, you agree to our Terms and Conditions and Privacy Policy.</p>
                     </div>
              </div>
       </div>
    </div>
    
    </>
  )
}

export default NewResumeChoice
