
import React from 'react';
import { PhoneIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex-shrink-0">
            <img className="h-10" src="./public/images/bigboxx-logo.png" alt="Bigboxx Logo" />
          </div>
          <div className="flex items-center space-x-6">
            <a href="tel:+91 8427123322" className="hidden md:flex items-center font-extrabold   text-xl font-medium text-gray-600 hover:text-green-600 transition-colors">
              <PhoneIcon className="h-5 w-5 mr-2 text-green-600" />
             <span className="ml-2 font-extrabold " > 8427123322 </span>
            </a>
            <a href="https://api.whatsapp.com/send?phone=918427123322&text=Hello%20BigBoxx%20Academy%2C%20I%20am%20interested%20in%20the%20UI%20UX%20Design%20Course.%20Please%20share%20course%20details%2C%20fees%2C%20duration%2C%20and%20placement%20support.
" className="px-5 py-2.5 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-transform hover:scale-105">
              Apply Now
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;