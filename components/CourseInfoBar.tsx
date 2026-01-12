import React from "react";

export default function CourseInfoSection() {
  const data = [
  { label: 'Human-centered design principles', value: '' },
  { label: 'Generative AI for designers', value: '' },
  { label: 'No-code automation tools', value: '' },
  { label: 'Agentic AI systems', value: '' },
  { label: 'Next-Gen UX Workflows', value: '' },
];

  return (
    <div className="w-full flex justify-center py-8">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-md border border-gray-200 lg:flex overflow-hidden">
        {data.map((item, index) => (
          <div
            key={index}
            className="px-10 py-6 flex flex-col items-center text-center"
          >
            <p className="text-lg font-bold text-gray-800 mt-1 whitespace-nowrap">{item.label}</p>
            {/* <p className="text-lg font-bold text-gray-800 mt-1 whitespace-nowrap">
              {item.value}
            </p> */}
            {index !== data.length - 1 && (
              <div className="hidden md:block w-px h-12 bg-gray-300 absolute right-0 top-1/2 -translate-y-1/2"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

