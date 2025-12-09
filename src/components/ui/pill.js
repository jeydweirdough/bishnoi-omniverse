import React from "react";

const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-2 text-xs md:text-sm px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
    {children}
  </span>
);

export default Pill;