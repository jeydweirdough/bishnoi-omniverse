import React from "react";

const Stat = ({ label, value }) => (
  <div className="flex flex-col items-start p-4 rounded-2xl bg-white/70 backdrop-blur shadow-sm">
    <div className="text-3xl font-semibold tracking-tight">{value}</div>
    <div className="text-sm text-gray-600 mt-1">{label}</div>
  </div>
);

export default Stat;