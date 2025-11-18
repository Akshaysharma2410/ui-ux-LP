
import React from 'react';
import { BeakerIcon, BoltIcon, PaintBrushIcon, Cog8ToothIcon } from './icons';

const skills = [
    {
        icon: <BeakerIcon className="h-8 w-8 text-green-600" />,
        title: 'Create Scalable Design Systems',
        description: 'Learn to organize UI patterns and build smart, reusable interface systems.'
    },
    {
        icon: <BoltIcon className="h-8 w-8 text-green-600" />,
        title: 'Prototype & Validate Ideas Quickly',
        description: 'Speed up design processes using AI-based wireframe & prototype generators.'
    },
    {
        icon: <PaintBrushIcon className="h-8 w-8 text-green-600" />,
        title: 'Apply Generative & Agentic AI',
        description: 'Use AI to build smarter user experiences and reduce manual work.'
    },
    {
        icon: <Cog8ToothIcon className="h-8 w-8 text-green-600" />,
        title: 'Map & Automate UX Workflows',
        description: 'Use no-code and Python automation to optimize your workflow.'
    }
];

const WhatYoullDo: React.FC = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                    What You Will Be to Do <span className="text-green-600">After Completing This Course</span>
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {skills.map((skill, index) => (
                    <div key={index} className="bg-white p-8 rounded-2xl border border-gray-200 text-center transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2">
                        <div className="mb-6 inline-flex items-center justify-center h-16 w-16 rounded-xl bg-green-100">
                            {skill.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{skill.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{skill.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhatYoullDo;