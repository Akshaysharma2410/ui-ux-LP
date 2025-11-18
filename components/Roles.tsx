import React, { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const roleCategories = [
  {
    name: "Freshers & Early-Career",
    roles: [
      { title: "Conversational UX Designer (Entry)", salary: "₹7 - 12" },
      { title: "AI Prototyping Designer (No-code)", salary: "₹6 - 10" },
      { title: "Junior UI/UX Designer (AI-Augmented)", salary: "₹7 - 12" },
      { title: "GenAI Product Design Specialist (Entry-Level)", salary: "₹8 - 15" },
      { title: "Associate UX Automation Designer", salary: "₹8 - 14" },
      { title: "No-Code/Low-Code UX Workflow Designer", salary: "₹7 - 12" },
      { title: "AI-Enhanced Visual/Graphic Designer", salary: "₹6 - 10" },
      { title: "UX Engineer", salary: "₹9 - 16" }
    ]
  },
  {
    name: "Experienced Professionals",
    roles: [
      { title: "Senior UX Designer (AI-Focused)", salary: "₹15 - 25" },
      { title: "AI Product Manager", salary: "₹18 - 30" },
      { title: "UX Lead / Manager", salary: "₹20 - 35" },
      { title: "Design Systems Architect", salary: "₹16 - 28" },
      { title: "Creative Technologist", salary: "₹14 - 22" },
      { title: "AI Ethics in Design Consultant", salary: "₹17 - 26" },
      { title: "Head of UX (AI Products)", salary: "₹30 - 50+" },
      { title: "Principal Designer (GenAI)", salary: "₹25 - 40" }
    ]
  }
];

const Roles: React.FC = () => {
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);

  const handlePrev = () => {
    setCurrentCategoryIndex((prev) => (prev === 0 ? roleCategories.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentCategoryIndex((prev) => (prev === roleCategories.length - 1 ? 0 : prev + 1));
  };

  const currentCategory = roleCategories[currentCategoryIndex];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-[#FAFDF7]">
      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 text-center">
        Roles <span className="text-green-600">You'll Be Future-Ready For</span>
      </h2>

      {/* Category Selector */}
      <div className="flex items-center justify-center space-x-8 mt-10 mb-12 text-gray-500">
        <button onClick={handlePrev} className="p-2 rounded-full hover:bg-white shadow transition-colors">
          <ChevronLeftIcon className="h-6 w-6" />
        </button>

        <p className="font-semibold text-xl text-gray-900 border-b-2 border-green-500 pb-1">
          {currentCategory.name}
        </p>

        <button onClick={handleNext} className="p-2 rounded-full hover:bg-white shadow transition-colors">
          <ChevronRightIcon className="h-6 w-6" />
        </button>
      </div>

      {/* Clean Roles Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {currentCategory.roles.map((role, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-green-300 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1"
          >
            <h3 className="font-semibold text-gray-700 h-14">{role.title}</h3>
            <p className="font-bold text-2xl text-gray-900">{role.salary}</p>
            <p className="text-sm text-gray-500">lakhs per annum</p>
          </div>
        ))}
      </div>

      {/* <p className="mt-10 text-sm text-gray-500 text-center">
        *Note: Neither Bigboxx Professional Academy nor its partners provide any job guarantee as part of the program.
      </p> */}
    </section>
  );
};

export default Roles;
