import React from "react";

const TimelineItem = ({ year, title, text }) => (
  <div className="grid grid-cols-12 gap-4">
    <div className="col-span-3 md:col-span-2">
      <div className="sticky top-24">
        <div className="text-xl md:text-2xl font-semibold text-amber-700">{year}</div>
      </div>
    </div>
    <div className="col-span-9 md:col-span-10">
      <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200">
        <div className="font-semibold mb-1">{title}</div>
        <p className="text-gray-700 leading-relaxed">{text}</p>
      </div>
    </div>
  </div>
);

export default TimelineItem;