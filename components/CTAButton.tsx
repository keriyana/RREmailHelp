import React from 'react';
import { PHONE_NUMBER } from '../constants';

interface CTAButtonProps {
  text?: string;
  className?: string;
  large?: boolean;
}

export const CTAButton: React.FC<CTAButtonProps> = ({
  text = `Call Now ${PHONE_NUMBER}`,
  className = '',
  large = false,
}) => {
  return (
    <a
      href={`tel:${PHONE_NUMBER}`}
      className={`cta-button inline-flex items-center justify-center font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 whitespace-nowrap ${
        large ? 'px-8 py-4 text-xl md:text-2xl' : 'px-6 py-3 text-lg'
      } ${className}`}
      aria-label="Call Roadrunner Email Support"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className={`mr-3 ${large ? 'h-7 w-7' : 'h-5 w-5'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
      </svg>
      {text}
    </a>
  );
};
