import React from "react";
import Section from "../ui/section";
import careersData from "../../data/careers.json";

const CareersSection = () => (
  <Section id="careers" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
    <div className="grid md:grid-cols-12 gap-8">
      <div className="md:col-span-7">
        <h2 className="text-3xl md:text-4xl font-bold">Careers</h2>
        <p className="text-gray-700 mt-3">
          Join a values‑driven, growth‑oriented team. We invest in people, processes and
          purpose—so you can do the best work of your career.
        </p>
        <div className="mt-6 space-y-4">
          {careersData.map((job, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm">
              <div className="font-semibold">{job.role}</div>
              <div className="text-sm text-gray-600">{job.loc}</div>
              <button className="mt-2 text-indigo-700 font-medium">Apply →</button>
            </div>
          ))}
        </div>
      </div>
      <div className="md:col-span-5">
        <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-100">
          <div className="font-semibold">Why Bishnoi Omniverse?</div>
          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
            <li>Mission‑aligned, ethical growth</li>
            <li>Cross‑division opportunities</li>
            <li>Learning & leadership pathways</li>
          </ul>
        </div>
      </div>
    </div>
  </Section>
);

export default CareersSection;