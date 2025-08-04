import React from "react";
import "./us.css";

const UsLinks = () => {
  const links = [
    { text: "NOTRE HISTOIRE", href: "#history" },
    { text: "NOTRE EXPERTISE", href: "#EXPERTISE" },
    { text: "NOS DOMAINES D'INTERVENTION", href: "#INTERVENTION" },
    { text: "CONTACTEZ-NOUS", href: "#CONTACTEZ" },
  ];

  return (
    <div className="nav-wrapper">
      <nav className="nav-linkss">
        {links.map((link, index) => (
          <a key={index} href={link.href} className="nav-link">
            {link.text}
            <span className="link-underline"></span>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default UsLinks;
