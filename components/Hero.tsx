import React from 'react';
import Applyformmain from "@/components/Applyformmain"

const degreeOptions = [
    { value: 'be', label: 'B.E./B.Tech' },
    { value: 'bca', label: 'BCA' },
    { value: 'bsc', label: 'B.Sc' },
    { value: 'other', label: 'Other' },
];

const percentageOptions = [
    { value: '<50', label: '< 50%' },
    { value: '50-60', label: '50% - 60%' },
    { value: '60-70', label: '60% - 70%' },
    { value: '>70', label: '> 70%' },
];

const experienceOptions = [
    { value: 'fresher', label: 'Fresher' },
    { value: '0-1', label: '0-1 Year' },
    { value: '1-3', label: '1-3 Years' },
    { value: '3+', label: '3+ Years' },
];

const knowledgeOptions = [
    { value: 'none', label: 'None' },
    { value: 'basic', label: 'Basic' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' },
];


const Hero: React.FC = () => {
  return (
    <div className="relative bg-gray-50">
      <div className="absolute inset-0">
        <img className="w-full h-full object-cover" src="./public/images/hero-1.png" alt="UI UX Designing" />
        <div className="absolute inset-0 bg-gradient-to-l from-stone-50/90 to-stone-50/95"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left text-shadow-lg">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Advanced UI/UX Design Course with <span className="text-green-600">GenAI & Agentic AI</span>
            </h1>

            <h4 className=" mt-6 text-1xl font-bold font-abold text-gray-900 ">UI UX Designing Course in Chandigarh – Become an AI-Powered UI/UX Designer at Bigboxx Professional Academy</h4>
            <p className="mt-4 text-lg text-gray-800 max-w-2xl mx-auto lg:mx-0">
              If you’re searching for the best UI UX design course in Chandigarh that teaches modern design + AI automation, this program is built for you.
            </p>
            <div className="mt-8">
              <a href="https://api.whatsapp.com/send?phone=918427123322" className="inline-block px-8 py-3 border border-white-300 text-white font-medium rounded-md text-white-700 bg-black transition-all duration-300 hover:bg-gray-100 hover:text-black transition-colors">
                Enroll Now
              </a>
            </div>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-2xl border border-gray-200">
            {/* <form action="#" method="POST" className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                <div>
                  <label htmlFor="full-name" className="block text-sm font-medium text-gray-700">Full Name *</label>
                  <input type="text" name="full-name" id="full-name" placeholder="Enter your full name" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address *</label>
                  <input type="email" name="email" id="email" placeholder="Enter your email" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm" />
                </div>
                <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number *</label>
                    <input type="tel" name="phone" id="phone" placeholder="Enter your phone number" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm" />
                </div>
                <div>
                  <label htmlFor="degree" className="block text-sm font-medium text-gray-700">Degree Qualification *</label>
                  <select id="degree" name="degree" defaultValue="" className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm">
                    <option value="" disabled>Select...</option>
                    {degreeOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="percentage" className="block text-sm font-medium text-gray-700">Graduation Percentage *</label>
                  <select id="percentage" name="percentage" defaultValue="" className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm">
                    <option value="" disabled>Select...</option>
                    {percentageOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700">Work Experience *</label>
                   <select id="experience" name="experience" defaultValue="" className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm">
                    <option value="" disabled>Select...</option>
                    {experienceOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="knowledge" className="block text-sm font-medium text-gray-700">Programming Knowledge *</label>
                   <select id="knowledge" name="knowledge" defaultValue="" className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm">
                    <option value="" disabled>Select...</option>
                    {knowledgeOptions.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex h-5 items-center">
                  <input id="terms" name="terms" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-green-600 focus:ring-green-500" />
                </div>
                <div className="ml-3 text-sm">
                  <p className="text-gray-500">By submitting this form, you agree to the <a href="#" className="font-medium text-gray-700 underline hover:text-green-600">Terms and Conditions</a> and <a href="#" className="font-medium text-gray-700 underline hover:text-green-600">Privacy Policy</a></p>
                </div>
              </div>
              <div>
                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors">
                  Submit
                </button>
              </div>
            </form> */}
            <Applyformmain/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;