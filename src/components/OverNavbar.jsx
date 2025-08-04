import React from "react";
import { IoMail } from "react-icons/io5";
import "./navbar.css";
const OverNavbar = () => {
  return (
    <div className="overnav">
      <div className="on-data">
        <div className="on-right">
          <div data-aos="fade-down">À PROPOS</div>
          <div data-aos="fade-down">CONTACTEZ-NOUS</div>
          <div data-aos="fade-down">ACTUALITÉS</div>
        </div>
        <div>
          <div>contact@mcs.ma</div>
          <IoMail />
        </div>
      </div>
    </div>
  );
};

export default OverNavbar;
