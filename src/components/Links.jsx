import React from "react";
import "./links.css";
import { href } from "react-router-dom";

const Links = () => {
  const links = [
    { text: "Nos Solutions", href: "#solutions" },
    { text: "Nos Products", href: "#products" },
    { text: "Nos Partenaires", href: "#partenaires" },
    { text: "Nos Références", href: "#références" },
  ];

  return (
    <div className="nav-wrapperr">
      <nav className="nav-linkss">
        {links.map((link, index) => (
          <a
            data-aos="zoom-out"
            key={index}
            href={link.href}
            className="nav-link"
          >
            {link.text}
            <span className="link-underline"></span>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default Links;
