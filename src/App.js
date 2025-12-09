import React from "react";
import NavLink from "./components/ui/nav-links";
import Pill from "./components/ui/pill";

// Import Sections
import HeroSection from "./components/sections/hero-sections";
import AboutSection from "./components/sections/about-section";
import RootsSection from "./components/sections/roots-section";
import DivisionsSection from "./components/sections/divisions-section";
import NewsSection from "./components/sections/news-section";
import CareersSection from "./components/sections/careers-section";
import ContactSection from "./components/sections/contact-section";
import Footer from "./components/footer";

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-white to-emerald-50 text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-2xl md:text-3xl font-bold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-500 via-white to-green-600">
                BISHNOI
              </span>
              <span className="ml-2 text-gray-700">Omniverse</span>
            </div>
            <Pill>Global Vision · Indian Values</Pill>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="home">Home</NavLink>
            <NavLink to="about">About</NavLink>
            <NavLink to="roots">Our Roots</NavLink>
            <NavLink to="divisions">Divisions</NavLink>
            <NavLink to="news">News</NavLink>
            <NavLink to="careers">Careers</NavLink>
            <NavLink to="contact">Contact</NavLink>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />
        <RootsSection />
        <DivisionsSection />
        <NewsSection year={year} />
        <CareersSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer year={year} />
    </div>
  );
}