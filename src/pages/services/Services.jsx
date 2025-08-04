import React from "react";
import EinFuhrung from "./EinFuhrung";
import SerLinks from "./SerLinkes";
import ListServices from "./ListServices";
import Partners from "../../components/Partners/Partners";
import { Link } from "react-router-dom";

const Services = () => {
  return (
    <>
      <EinFuhrung />
      <SerLinks />
      <ListServices />
      <Partners />
      <div className="underButtons">
        <Link to="/services">
          <button>Votre Services</button>
        </Link>
        <Link to="/aboutus">
          <button>Qui nous sommes ?</button>
        </Link>
      </div>
    </>
  );
};

export default Services;
