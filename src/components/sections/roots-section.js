import React from "react";
import Section from "../ui/section";
import Card from "../ui/card";
import TimelineItem from "../ui/timeline-item";
import FAQ from "../ui/faq";
import scrollToId from "../../hooks/use-scroll-to";
import timelineData from "../../data/roots-timeline.json";
import faqsData from "../../data/faqs.json";

const RootsSection = () => (
  <Section id="roots" className="bg-white/60 border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
      <div className="max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Roots: The Bishnoi Legacy</h2>
        <p className="text-gray-700 leading-relaxed">
          The Bishnoi community, founded in the 15th century by Guru Jambheshwar Ji
          Maharaj, has lived a 29‑principle code centred on conservation, compassion and
          disciplined living. This ethos inspires our work across the Omniverse today.
        </p>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <Card
          title="29 Principles"
          desc="From protecting trees and wildlife to water stewardship and simple living—timeless guidance that aligns with modern sustainability."
          cta="Read more"
          onClick={() => scrollToId("roots-timeline")}
        />
        <Card
          title="Khejarli Courage"
          desc="In 1730, Amrita Devi and 360+ Bishnois sacrificed their lives to save sacred Khejri trees—an early environmental movement."
          cta="View timeline"
          onClick={() => scrollToId("roots-timeline")}
        />
        <Card
          title="Legacy in Action"
          desc="We carry these values into pharma, agri and social initiatives—building growth that respects nature and people."
          cta="See how"
          onClick={() => scrollToId("divisions")}
        />
      </div>

      <div id="roots-timeline" className="mt-14 space-y-10">
        {timelineData.map((item, idx) => (
          <TimelineItem key={idx} {...item} />
        ))}
      </div>

      <div className="mt-14 grid md:grid-cols-2 gap-6">
        {faqsData.map((item, idx) => (
          <FAQ key={idx} q={item.q} a={item.a} />
        ))}
      </div>
    </div>
  </Section>
);

export default RootsSection;