import React from "react";
import Section from "../ui/section";
import Pill from "../ui/pill";
import divisionsData from "../../data/divisions.json";

const DivisionsSection = () => (
  <Section id="divisions" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
    <h2 className="text-3xl md:text-4xl font-bold mb-8">Divisions of Bishnoi Omniverse</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {divisionsData.map((d) => (
        <div key={d.id} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
          <h3 className="text-xl font-semibold mb-2">{d.title}</h3>
          <p className="text-gray-700 leading-relaxed mb-4">{d.desc}</p>
          <div className="flex items-center gap-2">
            <Pill>Quality First</Pill>
            <Pill>Sustainability</Pill>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default DivisionsSection;