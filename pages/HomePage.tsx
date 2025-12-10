import React from 'react';
import { CTAButton } from '../components/CTAButton';
import { PHONE_NUMBER } from '../constants';
import { PageWrapper } from '../components/PageWrapper';
import { Metadata } from '../components/Metadata';
import { homePageMetadata, serviceCategories } from '../data/pageData';

export const HomePage: React.FC = () => {
  const supportCategories = [
    'Login Issues',
    'Password Reset',
    'Account Recovery',
    'Email Configuration (POP3/SMTP/IMAP)',
    'Sending/Receiving Mail Problems',
    'Spam/Junk Filtering Issues',
    'Billing, Renewal, Payment Errors',
    'Account Cancellation',
  ];

  return (
    <>
      <Metadata metadata={homePageMetadata} />
      {/* Hero Section */}
      <section className="gradient-hero text-white py-16 md:py-24 text-center">
        <PageWrapper className="flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Need help with Roadrunner Email? <br /> Call <a href={`tel:${PHONE_NUMBER}`} className="text-yellow-300 hover:text-yellow-200 underline">{PHONE_NUMBER}</a> for instant support.
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mb-10 opacity-90">
            Experiencing Roadrunner email login issues, configuration problems, or billing inquiries? Our independent support specialists are here to provide fast, reliable solutions across the USA.
          </p>
          <CTAButton large />
        </PageWrapper>
      </section>

      {/* Support Categories Overview */}
      <section className="py-12 md:py-16 bg-gray-50">
        <PageWrapper>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">
            Comprehensive Support for All Your Roadrunner Email Needs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportCategories.map((category, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-500 hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-xl font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="text-blue-500 mr-3">✔</span> {category}
                </h3>
                <p className="text-gray-600 text-sm">
                  {/* Find a matching service description if available, otherwise generic text */}
                  {serviceCategories.find(s => category.startsWith(s.title.split(' ')[0]))?.description || 'Get expert assistance for this common Roadrunner email issue, ensuring a quick and effective resolution.'}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-lg text-gray-700 mb-6">
              Don't let email problems slow you down. Our friendly experts are ready to help!
            </p>
            <CTAButton large />
          </div>
        </PageWrapper>
      </section>

      {/* Trust & Reliability Section */}
      <section className="py-12 md:py-16 bg-blue-700 text-white">
        <PageWrapper className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.001 12.001 0 002.928 12c0 3.072 1.83 5.783 4.404 7.07C9.314 20.375 12 21 12 21s2.686-.625 4.668-1.93a12.001 12.001 0 001.684-2.825 11.954 11.954 0 01-3.69-2.09z" />
            </svg>
            <h3 className="text-xl font-bold mb-2">Trusted Experts</h3>
            <p className="opacity-90">Highly trained professionals dedicated to your satisfaction.</p>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-bold mb-2">Fast Service</h3>
            <p className="opacity-90">Quick diagnostics and resolutions to get you back online.</p>
          </div>
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto mb-4 text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <h3 className="text-xl font-bold mb-2">24/7 Availability</h3>
            <p className="opacity-90">Support when you need it, day or night.</p>
          </div>
        </PageWrapper>
      </section>
    </>
  );
};
