import React from "react";
import Section from "../ui/section";
import newsData from "../../data/news.json";

const NewsSection = ({ year }) => (
  <Section id="news" className="bg-white/60 border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl md:text-4xl font-bold">News & Media</h2>
        <button className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700">
          Submit Press Query
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {newsData.map((news) => (
          <div key={news.id} className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="text-sm text-gray-500">Press Note • {year}</div>
            <div className="font-semibold mt-2">{news.headline}</div>
            <p className="text-gray-700 mt-2">{news.summary}</p>
            <button className="mt-3 text-indigo-700 font-medium">Read more →</button>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

export default NewsSection;