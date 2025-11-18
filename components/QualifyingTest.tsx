
import React from 'react';
import { CheckCircleIcon } from './icons';

const testTopics = [
  'Design Principles',
  'Logical Reasoning',
  'AI Literacy & AI Tools for Design',
];

const guidelines = [
    '60 Minutes duration',
    'Sectional cutoff for areas to be tested',
    'Students can answer any section in any order'
]

const QualifyingTest: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-green-600">Qualifying Test</h2>
      </div>
      <div className="p-8 md:p-12 rounded-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">What You'll Be Tested On</h3>
            <ul className="space-y-4">
              {testTopics.map((topic, index) => (
                <li key={index} className="flex items-center">
                  <CheckCircleIcon className="h-6 w-6 text-green-600 mr-3" />
                  <span className="text-lg text-gray-700">{topic}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
             <h3 className="text-2xl font-bold text-gray-900 mb-4">Important Guidelines</h3>
             <ul className="space-y-3 list-disc list-inside text-gray-600">
                {guidelines.map((line, index) => (
                    <li key={index}>{line}</li>
                ))}
             </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualifyingTest;