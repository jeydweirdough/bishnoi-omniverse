import React from "react";
import scrollToId from "../hooks/use-scroll-to";

const Footer = ({ year }) => (
  <footer className="py-10">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-4 gap-8">
        <div>
          <div className="text-2xl font-bold">BISHNOI <span className="text-gray-700">Omniverse</span></div>
          <p className="text-gray-600 mt-2">
            Global ecosystem of values‑driven businesses—built on a 500‑year legacy of
            stewardship and service.
          </p>
        </div>
        <div>
          <div className="font-semibold mb-2">Explore</div>
          <ul className="space-y-2 text-gray-700">
            <li><button onClick={() => scrollToId("about")} className="hover:underline">About</button></li>
            <li><button onClick={() => scrollToId("roots")} className="hover:underline">Our Roots</button></li>
            <li><button onClick={() => scrollToId("divisions")} className="hover:underline">Divisions</button></li>
            <li><button onClick={() => scrollToId("careers")} className="hover:underline">Careers</button></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Legal</div>
          <ul className="space-y-2 text-gray-700">
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Contact</div>
          <ul className="space-y-2 text-gray-700">
            <li>ceo@bishnoiomniverse.com</li>
            <li>sales@bishnoipharmaceuticals.com</li>
            <li>csr@nareshbishnoitrust.org</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-gray-200 text-sm text-gray-600 flex flex-wrap items-center justify-between gap-3">
        <div>© {year} Bishnoi Omniverse. All rights reserved.</div>
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 rounded-full bg-orange-500 inline-block" />
          <span className="w-4 h-4 rounded-full bg-white border border-gray-300 inline-block" />
          <span className="w-4 h-4 rounded-full bg-green-600 inline-block" />
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;