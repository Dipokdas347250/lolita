import React from "react";

const Work = () => {
  const projects = [
    {
      id: 1,
      title: "E-commerce Ads Campaign",
      desc: "Achieved 4x ROAS using Facebook & Instagram Ads.",
      img: "https://picsum.photos/seed/ads1/800/600",
    },
    {
      id: 2,
      title: "Landing Page Optimization",
      desc: "Increased conversion rate from 1.9% → 4.7%.",
      img: "https://picsum.photos/seed/ads2/800/600",
    },
    {
      id: 3,
      title: "SEO Ranking Boost",
      desc: "Ranked 12+ competitive keywords on Google’s first page.",
      img: "https://picsum.photos/seed/ads3/800/600",
    },
  ];

  return (
    <section id="work" className="py-20 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">Selected Work</h2>
            <p className="text-gray-600 mt-1">Some marketing projects I've delivered</p>
          </div>
          <a href="#" className="text-indigo-600 hover:underline text-sm">
            View All →
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <article
              key={p.id}
              className="bg-white rounded-xl shadow overflow-hidden hover:shadow-md transition"
            >
              <img
                src={p.img}
                alt={p.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Work;
