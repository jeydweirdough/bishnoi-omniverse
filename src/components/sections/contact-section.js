import React from "react";
import Section from "../ui/section";

const ContactSection = () => (
  <Section id="contact" className="bg-white/60 border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
      <h2 className="text-3xl md:text-4xl font-bold">Contact Us</h2>
      <div className="grid md:grid-cols-12 gap-8 mt-6">
        <div className="md:col-span-7">
          <form className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm space-y-4">
            <div>
              <label className="block text-sm mb-1">Full Name</label>
              <input className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Your name" />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input type="email" className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="you@company.com" />
              </div>
              <div>
                <label className="block text-sm mb-1">Phone</label>
                <input className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="+91‑" />
              </div>
            </div>
            <div>
              <label className="block text-sm mb-1">Message</label>
              <textarea rows={4} className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="How can we help?" />
            </div>
            <button className="px-5 py-3 rounded-2xl bg-indigo-600 text-white hover:bg-indigo-700">Send Inquiry</button>
          </form>
        </div>
        <div className="md:col-span-5">
          <div className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="font-semibold mb-3">Offices</div>
            <ul className="text-gray-700 space-y-2">
              <li><span className="font-medium">India (HO)</span> — Ahmedabad, Gujarat</li>
              <li><span className="font-medium">Philippines</span> — Metro Manila</li>
              <li><span className="font-medium">Caribbean</span> — Nevis</li>
            </ul>
            <div className="mt-4 text-sm text-gray-500">
              For media & partnerships: partnerships@bishnoiomniverse.com
            </div>
          </div>
        </div>
      </div>
    </div>
  </Section>
);

export default ContactSection;