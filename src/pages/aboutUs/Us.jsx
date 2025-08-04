import React from "react";
import UsHeader from "./UsHeader";
import AboutSection from "./AboutSection";
import UsLinks from "./UsLinks";
import GoogleMapEmbed from "./MapSection";

const Us = () => {
  return (
    <>
      <UsHeader />
      <UsLinks />
      <AboutSection />
      <GoogleMapEmbed />
    </>
  );
};

export default Us;
