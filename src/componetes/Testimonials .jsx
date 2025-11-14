import React from "react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Client A",
      text: "Amazing experience! Our conversions doubled within 30 days.",
    },
    {
      name: "Client B",
      text: "Professional, fast delivery, and outstanding ad performance.",
    },
    {
      name: "Client C",
      text: "Great strategy, communication and real measurable results.",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-3xl font-bold text-center">Testimonials</h2>
        <p className="text-gray-600 text-center mt-2">
          What my clients say about working with me
        </p>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <blockquote
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-md transition"
            >
              <p className="text-gray-700">"{r.text}"</p>
              <footer className="mt-4 text-sm text-gray-500">– {r.name}</footer>
            </blockquote>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
