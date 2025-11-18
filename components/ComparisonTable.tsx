
import React from 'react';
import { CheckCircleIcon, XCircleIcon, RocketLaunchIcon, FaceFrownIcon } from './icons';

const comparisonData = [
    { dimension: 'Core Philosophy', iitm: 'Human-centered design + Agentic AI systems that adapt and evolve in real time', traditional: 'Focus on visual polish, wireframes, and usability heuristics' },
    { dimension: 'Curriculum Style', iitm: 'Full-stack design flow: Research -> prototyping -> AI agents -> automation', traditional: 'Tool-based training (Figma, XD, Sketch)' },
    { dimension: 'AI Integration', iitm: 'End-to-end AI & Agentic workflows for prototyping, testing, and analytics', traditional: 'Rarely beyond plugins' },
    { dimension: 'Tool Exposure', iitm: '30+ next-gen tools: Figma AI, Uizard, Relume, Galileo AI, LangChain, Flowise, Python', traditional: 'Covers standard design tools' },
    { dimension: 'Workflow Mapping', iitm: 'AI workflow mapping with self-updating design systems & automation', traditional: 'Missing (linear, static design process)' },
    { dimension: 'Skill Depth', iitm: 'Hybrid skillset: No-code + Python + AI analytics', traditional: 'No code focus, limited analytics' },
    { dimension: 'Capstone Project', iitm: 'Real industry briefs, AI-augmented UX projects reviewed by core faculty & mentors', traditional: 'Basic case studies or portfolio screens' },
    { dimension: 'Career Readiness', iitm: 'Job-ready portfolio for AI-augmented roles like UX Automation Specialist, AI Experience Architect', traditional: 'Junior-level UI/UX portfolio' },
];

const ComparisonTable: React.FC = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                    Traditional UI/UX Courses vs. BigBoxx’s
                </h2>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-emerald-600">
                    AI-Integrated Program
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white border-2 border-green-500 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center font-bold text-xl text-gray-900 mb-6">
                       <RocketLaunchIcon className="h-8 w-8 mr-3 text-green-600" />
                       Bigboxx Academy
                    </div>
                    <ul className="space-y-4">
                        {comparisonData.map(item => (
                            <li key={item.dimension} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                                <p className="font-semibold text-gray-600 text-sm mb-1">{item.dimension}</p>
                                <div className="flex items-start">
                                    <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                                    <p className="text-gray-700">{item.iitm}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                 <div className="bg-white border border-gray-200 rounded-2xl p-6">
                    <div className="flex items-center font-bold text-xl text-gray-900 mb-6">
                        <FaceFrownIcon className="h-8 w-8 mr-3 text-gray-500" />
                        Traditional Courses
                    </div>
                     <ul className="space-y-4">
                        {comparisonData.map(item => (
                            <li key={item.dimension} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                                <p className="font-semibold text-gray-600 text-sm mb-1">{item.dimension}</p>
                                <div className="flex items-start">
                                    <XCircleIcon className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                                    <p className="text-gray-700">{item.traditional}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default ComparisonTable;