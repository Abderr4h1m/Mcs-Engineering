import React from "react";
import "./Footer.css"; // We'll make this next
import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        {/* Top Section - Logo and Social Icons */}
        <div className="footer-top">
          <div className="logo">
            <img className="logo-footer" src="LogoOri.png" alt="" />
          </div>

          <div className="social-icons">
            <a
              href="https://web.facebook.com/profile.php?id=61553961132659&_rdc=1&_rdr"
              className="social-icon"
            >
              <FaFacebook />
            </a>
            <a
              href="https://api.whatsapp.com/send/?phone=0662074078&text&type=phone_number&app_absent=0"
              className="social-icon"
            >
              <FaWhatsapp />
            </a>
            <a
              href="https://www.linkedin.com/company/mesure-contr%C3%B4le-syst%C3%A8me/"
              className="social-icon"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.youtube.com/@mcs-xe7lq"
              className="social-icon"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Middle Section - Links */}
        <div className="footer-middle">
          <div className="links">
            <a href="#" className="link">
              Privacy
            </a>
            <a href="#" className="link">
              Policy
            </a>
          </div>
          <div className="nav-linksr">
            <Link to="/" className="nav-linkr">
              Accueil
            </Link>
            <Link to="/services" className="nav-linkr">
              Services{" "}
            </Link>
            <Link to="/Contact" className="nav-linkr">
              Contactez-Nous
            </Link>
            <Link to="/aboutus" className="nav-linkr">
              À Propos
            </Link>
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="footer-bottom">
          <p>Copyright © 2023. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
