import React from "react";
import "./PaymentAndEmployers.css";
import phonepay from "../../IMAGES/payment/phonepay.png";
import upi from "../../IMAGES/payment/upi.png";
import mastercard from "../../IMAGES/payment/mastercard.png";
import visa from "../../IMAGES/payment/visa.png";

import one from "../../IMAGES/payment/one.png";
import two from "../../IMAGES/payment/two.png";
import three from "../../IMAGES/payment/three.png";
import four from "../../IMAGES/payment/four.png";
import five from "../../IMAGES/payment/five.png";
import six from "../../IMAGES/payment/six.png";
import seven from "../../IMAGES/payment/seven.png";
import eight from "../../IMAGES/payment/eight.png";

function PaymentAndEmployers() {
  const employerLogos = [
    { src: one, alt: "Mashreq Bank" },
    { src: two, alt: "Etisalat" },
    { src: three, alt: "Al Ghurair Group" },
    { src: four, alt: "First Gulf Bank" },
    { src: five, alt: "Aramex" },
    { src: six, alt: "FertiGlobal" },
    { src: seven, alt: "Lulu" },
    // { src: eight, alt: "Danube" },
  ];

  return (
    <div className="Choose-payment-employers">
      <section className="Choose-payment-options">
        <div className="Choose-payment-options-img">
          <div className="Choose-payment-options-para">
            <p>Payment options we support</p>
          </div>
          <div className="Choose-payment-logos">
            <img src={phonepay} alt="PhonePe" />
            <img src={upi} alt="UPI" />
            <img src={mastercard} alt="Mastercard" />
            <img src={visa} alt="VISA" />
          </div>
        </div>
      </section>

      <section className="Choose-top-employers">
        <h2>Get Noticed by Top Employers!</h2>
        <div className="Choose-employer-logos">
          <div className="Choose-employer-logos-inner">
            {employerLogos.map((logo, index) => (
              <img key={`logo-${index}`} src={logo.src} alt={logo.alt} />
            ))}
            {employerLogos.map((logo, index) => (
              <img key={`logo-dup-${index}`} src={logo.src} alt={logo.alt} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PaymentAndEmployers;