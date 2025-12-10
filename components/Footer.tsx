import React from 'react';
import { Link } from 'react-router-dom';
import { NAV_ITEMS, PHONE_NUMBER } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12 md:mt-20 px-4 md:px-0 pb-20 md:pb-8"> {/* Added pb-20 for mobile sticky CTA */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        {/* Phone Number */}
        <div className="mb-6 md:mb-0">
          <h3 className="text-xl font-bold mb-2">Need Immediate Help?</h3>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="text-blue-300 hover:text-blue-500 text-3xl md:text-4xl font-extrabold flex items-center justify-center md:justify-start"
            aria-label="Call Roadrunner Email Support"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
            </svg>
            {PHONE_NUMBER}
          </a>
        </div>

        {/* Navigation Links */}
        <div className="mb-6 md:mb-0">
          <h3 className="text-xl font-bold mb-2">Quick Links</h3>
          <ul className="space-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.name}>
                <Link to={item.href} className="text-gray-300 hover:text-blue-400 text-sm">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal & Info */}
        <div className="text-gray-400 text-sm">
          <p className="mb-2">
            &copy; {new Date().getFullYear()} RR Email Help & Support USA. All rights reserved.
          </p>
          <ul className="flex justify-center md:justify-start space-x-4">
            <li>
              <Link to="/privacy-policy" className="hover:text-blue-400">
                Privacy Policy (Placeholder)
              </Link>
            </li>
            <li>
              <Link to="/terms-of-service" className="hover:text-blue-400">
                Terms of Service (Placeholder)
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-gray-300 text-base">
            24/7 Roadrunner Email Support – Call anytime.
          </p>
        </div>
      </div>
    </footer>
  );
};
