import React from 'react';

const toolLogos = [
    { name: "Figma", src: "/images/figma-logo.svg" },
    { name: "Uizard", src: "/images/Uizard-logo.svg" },
    { name: "Relume", src: "/images/Relume-logo.svg" },
    { name: "inVision", src: "/images/Invision-logo.svg" },
    { name: "cnava", src: "/images/canva-logo.svg" },
    { name: "Adobe XD", src: "/images/adobe_xd.svg" },
    { name: "Sketch", src: "/images/sketch-logo.svg" },
];

const Tools: React.FC = () => {
    const duplicatedLogos = [...toolLogos, ...toolLogos, ...toolLogos, ...toolLogos];

    return (
        <section className="text-center py-20 sm:py-24 overflow-hidden ">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-4xl font-extrabold tracking-tight text-gray-900 mb-4">
                    While mastering <span className="text-green-600">30+ tools</span>
                </h2>
                <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                    Gain hands-on experience with the industry's leading design and AI tools.
                </p>
            </div>

            {/* Rounded Container */}
            <div className="mt-16 relative max-w-7xl mx-auto border border-gray-200 rounded-3xl p-6 bg-white shadow-sm overflow-hidden">
                <div className="flex animate-marquee py-4">
                    {duplicatedLogos.map((tool, index) => (
                        <div key={index} className="flex-shrink-0 mx-8">
                            <img className="h-20 md:h-24 object-contain" src={tool.src} alt={tool.name} />
                        </div>
                    ))}
                </div>

                {/* Gradient fade left/right */}
                <div className="pointer-events-none absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white via-transparent to-white"></div>
            </div>
        </section>
    );
};

export default Tools;
