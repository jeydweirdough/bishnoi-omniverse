import React from "react";

const Card = ({ title, desc, cta, onClick }) => (
  <div className="group relative p-6 rounded-2xl bg-white/80 shadow-sm border border-gray-100 hover:shadow-md transition">
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-gray-600 leading-relaxed mb-4">{desc}</p>
    <button
      onClick={onClick}
      className="text-indigo-700 group-hover:text-indigo-900 font-medium inline-flex items-center"
    >
      {cta} <span className="ml-2">→</span>
    </button>
  </div>
);

export default Card;