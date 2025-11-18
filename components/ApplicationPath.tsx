
import React from 'react';

const steps = [
  { title: 'Submit Your Application', description: 'Apply online by sharing your basic details and interest in starting your design journey.' },
  { title: 'Profile Screening & Eligibility Check', description: 'Our team reviews your application to ensure you meet the initial requirements.' },
  { title: 'Confirm Your Seat', description: 'Secure your admission by completing the enrollment formalities.' },
  { title: 'Receive Your Welcome Letter', description: 'Get official confirmation along with all the program details and next steps.' },
  { title: 'Start the Foundation Module', description: 'Begin with essential design basics to build a strong understanding of UI and UX.' },
  { title: 'Join the Main UI/UX Program', description: 'Attend practical sessions, live classes, and hands-on workshops led by expert mentors.' },
  { title: 'Work on Real Projects', description: 'Apply everything you learn through practical assignments and industry-style projects.' },
  { title: 'Build Your Portfolio & Graduate', description: 'Complete your final project and create a professional portfolio to launch your design career.s' },
];

const ApplicationPath: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Your Step-by-Step Journey to Becoming a<br/> <span className="text-green-600"> UX/UI Designer</span></h2>
      </div>
      <div className="relative">
        <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gray-200 hidden md:block" aria-hidden="true"></div>
        <div className="space-y-12 md:space-y-0">
          {steps.map((step, index) => (
            <div key={index} className={`md:grid md:grid-cols-2 md:gap-x-16 items-center relative ${index % 2 !== 0 ? 'md:grid-flow-col-dense' : ''}`}>
                <div className={`flex flex-col items-start p-8 rounded-2xl bg-white border border-gray-200 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-2 ${index % 2 !== 0 ? 'md:col-start-1' : 'md:col-start-2'}`}>
                    <div className="flex items-center text-green-600 mb-3">
                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-green-100 text-green-700 font-bold mr-3">{index + 1}</div>
                        <h3 className="font-bold text-lg text-gray-900">{step.title}</h3>
                    </div>
                    <p className="text-gray-600">{step.description}</p>
                </div>
                 <div className="hidden md:flex absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2">
                    <div className="w-5 h-5 rounded-full bg-green-500 ring-8 ring-gray-50"></div>
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApplicationPath;