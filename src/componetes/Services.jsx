import React from "react";
import { FaBullhorn, FaChartLine, FaLaptopCode, FaSearch } from "react-icons/fa";

const Services = () => {
  const items = [
    {
      icon: <FaBullhorn className="text-indigo-600 text-3xl" />,
      title: "Social Media Marketing",
      desc: "Complete strategy, content creation & ad campaigns that drive real results.",
    },
    {
      icon: <FaChartLine className="text-indigo-600 text-3xl" />,
      title: "Performance Marketing",
      desc: "Facebook, Instagram & Google Ads with measurable growth.",
    },
    {
      icon: <FaSearch className="text-indigo-600 text-3xl" />,
      title: "SEO Optimization",
      desc: "Rank higher on Google with smart SEO strategies and keyword research.",
    },
    {
      icon: <FaLaptopCode className="text-indigo-600 text-3xl" />,
      title: "Landing Page & Funnels",
      desc: "High-converting landing pages built with React & Tailwind.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-white px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          My <span className="text-indigo-600">Services</span>
        </h2>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          I help businesses grow through modern digital marketing strategies.
        </p>

        {/* Grid */}
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((card, i) => (
            <div
              key={i}
              className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-md transition"
            >
              <div>{card.icon}</div>
              <h3 className="mt-4 font-semibold text-lg">{card.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
