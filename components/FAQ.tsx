
import React, { useState } from 'react';
import { ChevronDownIcon } from './icons';

const faqData = {
    "Program Overview & Eligibility": [
        {
            question: "Is this program suitable for beginners?",
            answer: "This program is designed for individuals with some foundational knowledge in design or technology. While absolute beginners can apply, it is recommended to have some prior experience to get the most out of the advanced topics covered."
        },
        {
            question: "What are the eligibility criteria?",
            answer: "Applicants should have a Bachelor's degree (minimum 3 years) in any discipline with at least 50% marks. We also welcome diploma holders. Preference is given to candidates with at least 1 year of relevant work experience."
        },
    ],
    "Learning Format & Pedagogy": [
        {
            question: "What is the primary mode of instruction?",
            answer: "The program is conducted primarily through live online weekend sessions, complemented by hands-on labs and design clinics. This blended approach ensures both theoretical understanding and practical application of skills."
        },
        {
            question: "What if I miss a live session?",
            answer: "All live sessions are recorded and made available on our learning platform within 24 hours, so you can catch up at your convenience without missing out on any content."
        },
    ],
    "Curriculum & Tools": [
        {
            question: "How practical is the curriculum?",
            answer: "The curriculum is heavily project-based. You will work on multiple real-world case studies and a final capstone project to build a strong portfolio that showcases your skills to potential employers."
        },
        {
            question: "Do I need to purchase any software?",
            answer: "Most of the tools used in the program are either cloud-based with free tiers (like Figma) or will be provided. Any specific software requirements will be communicated well in advance."
        }
    ],
    "Career Pathways": [
        {
            question: "Is there any job assistance provided?",
            answer: "Yes, we offer comprehensive career support, including resume building, mock interviews, and access to our network of hiring partners. However, we do not provide a job guarantee."
        },
        {
            question: "What kind of roles can I apply for after this program?",
            answer: "You will be well-prepared for roles like AI/UX Designer, Product Designer, UX Automation Specialist, Conversational Designer, and other emerging roles at the intersection of design and artificial intelligence."
        }
    ]
};

const categories = Object.keys(faqData);

const AccordionItem: React.FC<{ question: string; answer: string; isOpen: boolean; onClick: () => void }> = ({ question, answer, isOpen, onClick }) => {
    return (
        <div className="border-b border-gray-200">
            <h3>
                <button type="button" className="flex items-center justify-between w-full py-6 text-left font-medium text-gray-900 hover:text-green-600 transition-colors" onClick={onClick}>
                    <span className="text-lg">{question}</span>
                    <ChevronDownIcon className={`w-5 h-5 transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-green-600' : 'text-gray-400'}`} />
                </button>
            </h3>
            <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                    <div className="pb-6 pr-12">
                        <p className="text-gray-600">{answer}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

const FAQ: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [activeCategory, setActiveCategory] = useState<string>(categories[0]);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);
        setOpenIndex(0); // Open the first question of the new category
    }

    const currentFaqs = faqData[activeCategory as keyof typeof faqData];

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Frequently Asked Questions</h2>
                <p className="mt-4 text-lg text-gray-600">We know you might have some questions before getting started.</p>
            </div>

            <div className="border-b border-gray-200 flex justify-center">
                <div className="flex items-center justify-center space-x-2 md:space-x-4 overflow-x-auto pb-px" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {categories.map(category => (
                    <button 
                        key={category}
                        onClick={() => handleCategoryChange(category)}
                        className={`text-center text-sm py-3 whitespace-nowrap px-3 transition-colors ${activeCategory === category ? 'font-semibold text-green-600 border-b-2 border-green-500' : 'text-gray-500 hover:text-gray-800'}`}
                    >
                        {category}
                    </button>
                ))}
                </div>
            </div>

            <div className="max-w-3xl mx-auto mt-8">
                {currentFaqs.map((faq, index) => (
                    <AccordionItem 
                        key={index}
                        question={faq.question}
                        answer={faq.answer}
                        isOpen={openIndex === index}
                        onClick={() => handleToggle(index)}
                    />
                ))}
            </div>
        </section>
    );
};

export default FAQ;