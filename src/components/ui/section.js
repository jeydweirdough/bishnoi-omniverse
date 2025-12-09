import React from "react";

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`scroll-mt-24 ${className}`}>
    {children}
  </section>
);

export default Section;