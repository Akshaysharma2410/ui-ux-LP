
import React from 'react';
import { TwitterIcon, InstagramIcon, LinkedinIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
         <div className="flex justify-center mb-8">
            <img className="h-10" src="./public/images/bigboxx-logo.png" alt="Bigboxx Logo" />
          </div>
        {/* <div className="flex justify-center space-x-6">
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Program Overview</a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Curriculum</a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Leadership</a>
            <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">FAQs</a>
        </div> */}
        <div className="flex justify-center space-x-6 mt-8">
            <a href="https://x.com/bigboxxofficial" className="text-gray-400 hover:text-green-600 transition-colors">
                <TwitterIcon className="h-6 w-6" />
            </a>
            <a href="https://www.instagram.com/bigboxxacademy/" className="text-gray-400 hover:text-green-600 transition-colors">
                <InstagramIcon className="h-6 w-6" />
            </a>
            <a href="https://www.linkedin.com/company/bigboxx-academy/" className="text-gray-400 hover:text-green-600 transition-colors">
                <LinkedinIcon className="h-6 w-6" />
            </a>
        </div>
        <div className="mt-8 text-sm text-gray-500">
          <p>&copy; 2025 Bigboxx Professional Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;