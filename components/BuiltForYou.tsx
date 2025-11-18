
import React from 'react';
import { BookOpenIcon, BriefcaseIcon, SparklesIcon, CodeBracketIcon, ClipboardDocumentCheckIcon } from './icons';

const qualifications = [
  { icon: <BookOpenIcon className="h-7 w-7 text-green-600" />, title: 'Educational Qualification', description: 'This UI/UX Designing Course is open for all students who have completed 10th or 12th class from any stream and are excited to start a creative digital career.' },
  { icon: <SparklesIcon className="h-7 w-7 text-green-600" />, title: 'Freshers & Beginners Welcome', description: 'This course is designed for complete beginners and freshers who want to learn UI/UX design from the basics without needing any previous technical or design experience.' },
  { icon: <CodeBracketIcon className="h-7 w-7 text-green-600" />, title: 'No Prior Knowledge Required', description: 'You don’t need coding, software skills, or design experience—our trainers teach every concept from scratch using simple, practical examples.' },
  { icon: <ClipboardDocumentCheckIcon className="h-7 w-7 text-green-600" />, title: 'Simple Selection Process', description: 'Admission is based on a short and friendly interaction round where we understand your interest in creativity and your willingness to learn UI/UX design.' },
  // { icon: <ClipboardDocumentCheckIcon className="h-7 w-7 text-green-600" />, title: 'Selection Process', description: 'All applicants must clear a pre-screen exam testing design aptitude, logical reasoning, and familiarity with AI/UX fundamentals.' },
];

const BuiltForYou: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">Why This Course Is Perfect for the <span className="text-green-600">People Like You?</span></h2>
      </div>
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
            {qualifications.map((item, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 mr-5 mt-1">{item.icon}</div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden lg:block">
            <img src="./public/images/why-course.png" alt="Happy student" className="rounded-xl w-96 h-full object-cover shadow-md" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BuiltForYou;