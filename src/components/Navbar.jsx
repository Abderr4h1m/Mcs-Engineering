import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Navbar.css";

const Navbar = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
    };

    // Set initial state
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Clean up
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { id: 1, name: "Accueil", path: "/" },
    { id: 2, name: "Services", path: "/services" },
    { id: 3, name: "Contactez-Nous", path: "/contact" },
    { id: 4, name: "À Propos", path: "/aboutus" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" data-aos="fade-down" data-aos-delay="100">
          <Link to="/">
            <img src="LogoOri.png" alt="Company Logo" />
          </Link>
        </div>

        {/* Desktop Navigation */}
        {!isMobile && (
          <ul className="nav-menu" data-aos="fade-down" data-aos-delay="200">
            {navItems.map((item, i) => (
              <li
                key={item.id}
                className="nav-item"
                data-aos="fade-down"
                data-aos-delay={300 + i * 100}
              >
                <Link to={item.path} className="nav-links">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        )}

        {/* Mobile Navigation */}
        {isMobile && (
          <>
            <div
              className="mobile-menu-icon"
              onClick={toggleMenu}
              data-aos="fade-down"
              data-aos-delay="200"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </div>
            {isMenuOpen && (
              <ul
                className="nav-menu-mobile"
                data-aos="fade-down"
                data-aos-delay="300"
              >
                {navItems.map((item, i) => (
                  <li
                    key={item.id}
                    className="nav-item-mobile"
                    data-aos="fade-down"
                    data-aos-delay={400 + i * 100}
                  >
                    <Link
                      to={item.path}
                      className="nav-links-mobile"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
