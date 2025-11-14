import React from "react";
import lolita from "../assets/lolita.jpg"

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gray-50 px-6 pt-24"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT: Text */}
        <div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900 fade-up">
            I am <span className="text-indigo-600">Lolita Rani</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-800 mt-2 fade-up delay-200">
            Digital Marketer
          </h2>

          <p className="mt-4 text-gray-600 text-lg fade-up delay-400">
            I help brands grow with high-converting campaigns, landing pages,  
            and full marketing funnels using data-driven strategies.
          </p>

          <div className="mt-6 flex gap-4 fade-up delay-600">
            <a
              href="#contact"
              className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300 animate-bounce"
            >
              Hire Me
            </a>
            <a
              href="#work"
              className="px-8 py-3 border border-gray-300 rounded-md hover:bg-gray-100 transition-transform duration-300"
            >
              View Work
            </a>
          </div>
        </div>

        {/* RIGHT: Image */}
        <div className="flex justify-center">
          <img
            src={lolita}
            alt="Lolita Rani"
            className="w-80 h-80 md:w-96 md:h-96 object-cover rounded-xl shadow-lg hover:scale-105 transition-transform duration-500"
          />
        </div>

      </div>

      {/* Custom Text Animations */}
      <style>
        {`
          .fade-up {
            opacity: 0;
            transform: translateY(20px);
            animation: fadeUp 1s forwards;
          }
          .delay-200 { animation-delay: 0.2s; }
          .delay-400 { animation-delay: 0.4s; }
          .delay-600 { animation-delay: 0.6s; }

          @keyframes fadeUp {
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
          .animate-bounce {
            animation: bounce 1s infinite;
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
