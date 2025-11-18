
import React, { useState } from "react";

const categories = [
  {
    name: "Creative Designers & Visual Thinkers",
    desc:
      "Perfect for creatives who want to elevate their visual skills into full-scale UI/UX and AI-enhanced product design.",
  },
  {
    name: "Product Leads, Marketers & Startup Founders",
    desc:
      "Ideal for professionals aiming to build intuitive products, boost user experience, and understand strategic design workflows.",
  },
  {
    name: "Front-End & Web Developers",
    desc:
      "Great for developers looking to strengthen design thinking and craft user-loved digital interfaces.",
  },
  {
    name: "Professionals Shifting Careers",
    desc:
      "A strong pathway for individuals transitioning toward a high-growth creative career in UI/UX design.",
  },
  {
    name: "Students & Recent Graduates",
    desc:
      "A future-ready foundation for beginners eager to start a successful career in digital product design.",
  },
  {
    name: "Working Professionals Exploring AI Design",
    desc:
      "Designed for professionals wanting to integrate AI-driven workflows and automate key stages of the design process.",
  },
];

const IdealFor: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 ">
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
          Who This Program Is Designed For
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          A professional UI/UX program tailored for learners at every stage — from beginners to working professionals.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Category Buttons */}
        <div className="space-y-4">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setActiveCategory(category)}
              className={`w-full p-5 rounded-xl text-left border transition-all duration-300 shadow-sm hover:shadow-md ${
                activeCategory.name === category.name
                  ? "bg-green-100 border-green-300 text-green-800"
                  : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="font-semibold text-lg">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Right: Description Panel */}
        <div className="bg-white p-10 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center text-center">
          <img
            src="./public/images/ideal.jpg"
            alt="Professional working"
            className="rounded-xl w-full object-cover shadow-lg mb-6 max-h-72"
          />
          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            {activeCategory.desc}
          </p>
        </div>
      </div>
    </section>
  );
};

export default IdealFor;
