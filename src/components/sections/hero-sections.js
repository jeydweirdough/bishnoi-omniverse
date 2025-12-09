import React from "react";
import Section from "../ui/section";
import Stat from "../ui/stat";
import scrollToId from "../../hooks/use-scroll-to";
import mountainImg from "../../assets/mountain-bg.avif";

const HeroSection = () => (
  <Section id="home" className="max-w-7xl mx-auto px-4 md:px-6 pt-12 md:pt-20">
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Transforming Sectors. Empowering Communities. Building a Borderless Future.
        </h1>
        <p className="mt-5 text-lg text-gray-700 leading-relaxed">
          Bishnoi Omniverse is a diversified group rooted in a 500‑year legacy of
          conservation and compassion. We combine global scale with Indian values to build
          enduring businesses across Pharmaceuticals, Hydroponics, Dairy and Social Impact.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => scrollToId("divisions")}
            className="px-5 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700"
          >
            Explore Divisions
          </button>
          <button
            onClick={() => scrollToId("roots")}
            className="px-5 py-3 rounded-2xl bg-white border border-gray-200 hover:bg-gray-50"
          >
            Discover Our Roots
          </button>
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          <Stat label="Countries Served" value="30+" />
          <Stat label="Divisions" value="4+" />
          <Stat label="Years of Legacy" value=">500" />
          <Stat label="Lives Touched" value="1M+" />
        </div>
      </div>
      <div className="md:pl-8">
        <div className="relative rounded-3xl overflow-hidden border border-gray-200 shadow-sm">
          <div 
            className="aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${mountainImg})` }} 
            />
            </div>
        <p className="text-sm text-gray-500 mt-3">
          Symbolic visual: growth, connection and a future‑ready ecosystem.
        </p>
      </div>
    </div>
  </Section>
);

export default HeroSection;