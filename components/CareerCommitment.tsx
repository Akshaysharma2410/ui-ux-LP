import React from 'react';

const commitments = [
  { title: 'Adobe Photoshop', image: '/images/Photoshop.jpeg' },
  { title: 'Figma', image: '/images/Figma1.jpg' },
  { title: 'IIustrator', image: '/images/Ai.png' },
  { title: 'Vector Art', image: '/images/Vector.webp' },
  { title: 'Video editing', image: '/images/Video.jpg' },
  { title: 'AdobeXD', image: '/images/adobeXD.jpeg' },
];

const CareerCommitment: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center md:text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">Design the Future <span className="text-4xl md:text-5xl font-bold tracking-tight text-green-600">of Digital Experiences</span></h2>
        {/* <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-green-600">of Digital Experiences</h2> */}
<p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto text-center">
From your first screen to your final prototype, we guide you with expert support at every step.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {commitments.map((item, index) => (
          <div key={index} className="relative rounded-xl overflow-hidden shadow-lg group">
            <img src={item.image} alt={item.title} className="w-full h-64 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6">
              <h3 className="text-xl font-bold text-white transition-transform duration-300 group-hover:-translate-y-1">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CareerCommitment;