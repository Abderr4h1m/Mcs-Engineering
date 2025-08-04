import React from "react";
import "./Services.css";
const SerLinks = () => {
  const links = [
    { text: "Nos Services", href: "#services" },
    { text: "Nos Références", href: "#références" },
  ];

  return (
    <div className="service-nav-container">
      <nav className="service-nav-list">
        {links.map((link, index) => (
          <a
            data-aos="zoom-out"
            key={index}
            href={link.href}
            className="service-nav-item"
          >
            {link.text}
            <span className="service-link-underline"></span>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default SerLinks;
