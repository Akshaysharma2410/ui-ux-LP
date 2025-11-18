
import React from 'react';
import { SparklesIcon, CodeBracketIcon, BriefcaseIcon, CheckCircleIcon } from './icons';

const highlights = [
    {
        icon: <SparklesIcon className="w-8 h-8 text-green-600" />,
        title: "Create Dynamic & Intelligent User Experiences",
        description: "Learn to build interfaces that adjust automatically, use context, and deliver personalized interactions—far beyond basic screens or static designs."
    },
    {
        icon: <BriefcaseIcon className="w-8 h-8 text-green-600" />,
        title: "Work with AI as Your Design Partner",
        description: "Use powerful GenAI and Agentic AI tools to accelerate your workflows—generate layouts, redesign interfaces, analyze users, automate repetitive tasks, and validate ideas faster."
    },
    {
        icon: <CodeBracketIcon className="w-8 h-8 text-green-600" />,
        title: "Blend Creativity with Automation",
        description: "You will learn how to connect design thinking with automation, no-code tools, and AI pipelines, giving you an in-demand hybrid skillset"
    },
    {
        icon: <CheckCircleIcon className="w-8 h-8 text-green-600" />,
        title: "Build a Portfolio That Gets Recruiters’ Attention",
        description: "Work on real projects, redesigns, AI-powered user journeys, dashboards, and capstone assignments that prove your readiness for UI/UX jobs."
    }
];

const ProgramHighlights: React.FC = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-4xl font-extrabold tracking-tight text-gray-900">
                    Why This Course Is Perfect for the<span className="text-green-600"> Next-Generation Designer</span>
                </h2>
                <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">This program helps you evolve into an AI-First Designer, creating experiences that are intelligent, adaptive, and ready for the future.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {highlights.map((item, index) => (
                   <div key={index} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm transition-all duration-300 hover:border-green-300 hover:shadow-lg hover:-translate-y-1">
                        <div className="flex items-center mb-4">
                            <div className="bg-green-100 p-3 rounded-lg mr-5">
                               {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                        </div>
                        <p className="text-gray-600">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProgramHighlights;