
import React from 'react';
import { CheckBadgeIcon, UsersIcon, WrenchScrewdriverIcon, ArrowPathIcon } from './icons';

const clinicItems = [
    {
        icon: <CheckBadgeIcon className="h-8 w-8 text-green-600" />,
        title: 'Solve real product design challenges',
        description: 'Work on dashboards, mobile apps, onboarding flows, and enterprise systems.'
    },
    {
        icon: <UsersIcon className="h-8 w-8 text-green-600" />,
        title: 'Co-create with AI tools',
        description: 'Use AI to generate screens, restructure content, build variants, and ideate multiple concepts.'
    },
    {
        icon: <WrenchScrewdriverIcon className="h-8 w-8 text-green-600" />,
        title: 'Build AI-first Design Systems',
        description: 'Create components, tokens, patterns & workflows enhanced by automation.'
    },
    {
        icon: <ArrowPathIcon className="h-8 w-8 text-green-600" />,
        title: 'Send Weekly Design Iterations',
        description: 'Improve and refine your work with continuous feedback.'
    }
];

const AIClinic: React.FC = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                    The <span className="text-green-600">“AI Design Lab”</span> – Practical Real-World Training
                </h2>
                <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                    Go beyond theory with practical labs where you build, test, and refine real-world design solutions using advanced AI tools.
                </p>
            </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {clinicItems.map((item, index) => (
                    <div key={index} className="bg-white p-8 rounded-2xl border border-gray-200 text-left transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2">
                        <div className="mb-6 inline-flex items-center justify-center h-16 w-16 rounded-xl bg-green-100">
                            {item.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AIClinic;