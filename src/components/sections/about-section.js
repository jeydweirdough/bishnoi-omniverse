import React from "react";
import Section from "../ui/section";
import Pill from "../ui/pill";

const AboutSection = () => (
  <Section id="about" className="max-w-7xl mx-auto px-4 md:px-6 py-16">
    <div className="grid md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-7">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">About Us</h2>
        <p className="text-gray-700 leading-relaxed">
          We are builders of resilient, high‑trust businesses. Our operating model blends
          disciplined execution with long‑term, values‑driven leadership. The Omniverse
          approach enables shared capabilities—quality, compliance, supply chains and
          community partnerships—across multiple sectors and geographies.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Pill>Integrity</Pill>
          <Pill>Innovation</Pill>
          <Pill>Impact</Pill>
        </div>
      </div>
      <div className="md:col-span-5">
        <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
          <div className="font-semibold mb-2">Leadership</div>
          <ul className="space-y-2 text-gray-700">
            <li>
              <span className="font-medium">Naresh Bishnoi</span> — Group Founder & Chair
            </li>
            <li>
              <span className="font-medium">Executive Team</span> — CEO, Life Sciences & Agri
            </li>
            <li>
              <span className="font-medium">Advisory Board</span> — Industry & community leaders
            </li>
          </ul>
        </div>
      </div>
    </div>
  </Section>
);

export default AboutSection;