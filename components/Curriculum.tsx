
import React, { useState } from 'react';
import { ChevronDownIcon } from './icons';

const modules = [
    "Module 1: Creating User Journeys with AI and Human Centred Design",
    "Module 2: Mastering Visual Design Aesthetics",
    "Module 3: Wireframing & Prototyping Designs",
    "Module 4: Conduct Usability Testing & Analyze Feedback",
    "Module 5: Generative AI for UX Design",
    "Module 6: Crafting Prompts for Visual Design",
    "Module 7: Build No-Code Co-Design Agents",
    "Module 8: Implement RAG & Multimodal Workflows in Design",
    "Module 9: Map AI-Driven UX Workflows",
    "Module 10: Refine Designs with Feedback Loops & AI Optimization",
    "Module 11: Design and Consumer Psychology",
    "Module 12: Automate Design Systems & Handoff Processes",
    "Module 13: Automate UI Testing with Python",
    "Module 14: Analyze UX Feedback with Sentiment-Aware Analytics",
    "Module 15: Design Agent Workflows with Python",
    "Module 16: Capstone Project – AI-Enhanced UX Design"
];

const AccordionItem: React.FC<{ title: string; isOpen: boolean; onClick: () => void }> = ({ title, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200">
            <h2 id={`accordion-heading-${title}`}>
                <button 
                    type="button" 
                    className={`flex items-center justify-between w-full p-6 text-left font-medium hover:bg-gray-100 transition-colors duration-300 focus:outline-none ${isOpen ? 'text-green-700 bg-green-50' : 'text-gray-900'}`}
                    onClick={onClick}
                    aria-expanded={isOpen}
                    aria-controls={`accordion-body-${title}`}
                >
                    <span className="text-lg">{title}</span>
                    <ChevronDownIcon className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
            </h2>
            <div 
                id={`accordion-body-${title}`}
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                aria-labelledby={`accordion-heading-${title}`}
            >
                <div className="overflow-hidden">
                    <div className="p-6 pt-0 bg-green-50">
                        <p className="text-gray-600">Details for this module are coming soon. Check back later for more information on the course content and learning objectives.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

const Curriculum: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight">
                    From Designing Screens to Building <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-emerald-600">AI-Augmented Experiences</span>
                </h2>
                {/* <p className="mt-4 text-lg text-gray-600 font-semibold">...in just 8 months.</p> */}
            </div>
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                {modules.map((module, index) => (
                    <AccordionItem 
                        key={index} 
                        title={module}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
            <div className="text-center mt-12">
                 <a href="Tel:+91 8427123322" className="inline-block px-8 py-3 border border-gray-300 text-base font-medium rounded-full text-gray-700 bg-white hover:bg-gray-100 shadow-sm transition-colors">
                    Know More
                </a>
            </div>
        </section>
    );
};

export default Curriculum;