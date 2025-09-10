import React from 'react'
import Header from '../components/layout/Header'
import '../styles/region.css'

function Contry() {
  return (
  <>
  <div className="regionpage-main">
  <Header></Header>
  
  <div className="regionpage-base">
       <div className="regionpage-base-sub">
              <div className="regionpage-base-title-and-sub">
              <div className="regionpage-base-title">
                     <p>Where are you focusing your job search?</p>

              </div>
              <div className="regionpage-base-sub-title">
                     <p>We'll recommend the right templates for your target country.</p>
              </div>
              </div>
              <div className='regionpage-input-main'>
              <div className='regionpage-input-name'>
                 <p>Select a Country</p>
              </div>
              <div className='regionpage-input'>
                     <input type="text" name="" id="" />
              </div>
              </div>        
              <div className="regionpage-continew-button-main">
                     <div className="regionpage-continew-button">
                            <p>Continue</p>
                     </div>
              </div>  

              <div className="regionpage-footer-main">
                     <div className="regionpage-footer">
                            <p>TERMS AND CONDITION</p>
                            <p>|</p>
                            <p>PRIVESY POLICY</p>
                            <p>|</p>
                            <p>CONTACT US</p>
                            
                     </div>

              </div>
       </div>
       

  </div>
  </div>

  
  </>
  )
}

export default Contry
