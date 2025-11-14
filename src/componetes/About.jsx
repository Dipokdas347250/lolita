import React from "react";
import lolit from "../assets/lolita.jpg"


const About = () => {
  return (
    <section id="about" className="py-20 bg-white px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={lolit}
            alt="about"
            className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-xl shadow-lg"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-3xl font-bold">About Me</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Hi! I’m a digital marketer focused on results-driven strategies.  
            I build high-converting ad campaigns, SEO-focused content,  
            and fast, modern landing pages using React & TailwindCSS.
          </p>

          <p className="mt-4 text-gray-600 leading-relaxed">
            My goal is simple: help brands grow faster with data-backed  
            marketing solutions and clean, user-friendly websites.
          </p>

          {/* Skills */}
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm font-medium text-gray-700">
            <li>• 1+ Years Experience</li>
            <li>• Facebook Ads Expert</li>
            <li>• SEO & Content Marketing</li>
            <li>• Conversion Optimization</li>
            <li>• Lead Generation Funnels</li>
           
          </ul>
        </div>

      </div>
    </section>
  );
};

export default About;
