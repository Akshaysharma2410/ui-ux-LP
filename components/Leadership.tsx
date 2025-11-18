import React from "react";

const Leadership: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-2 py-10 text-center">
      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
        Learn From{" "}
        <span className="text-green-600">Top Industry Experts</span>
      </h2>

      {/* Subheading */}
      <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
        At <span className="font-semibold text-gray-800">Bigboxx Professional Academy</span>, 
        you’ll gain knowledge directly from professionals shaping the future of 
        UI/UX, product strategy, visual communication, and AI-driven design.  
        Our expert mentors provide actionable insights, real-world workflows, 
        and strategic design thinking skills that elevate your creative career.
      </p>

      {/* Card Grid Placeholder — Uncomment when leaders[] is active */}
      {/* 
      <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10">
        {leaders.map((leader) => (
          <div
            key={leader.name}
            className="group bg-white/70 backdrop-blur-xl shadow-lg rounded-2xl p-5 flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <div className="relative">
              <img
                className="h-28 w-28 rounded-full object-cover shadow-md border border-gray-200 group-hover:scale-105 transition-all duration-300"
                src={leader.image}
                alt={leader.name}
              />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              {leader.name}
            </h3>
            <p className="text-sm text-gray-600">{leader.title}</p>
            <p className="text-sm text-gray-500 font-medium">{leader.company}</p>
          </div>
        ))}
      </div>
      */}
    </section>
  );
};

export default Leadership;
