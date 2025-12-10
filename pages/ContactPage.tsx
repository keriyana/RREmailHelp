import React from 'react';
import { PageWrapper } from '../components/PageWrapper';
import { ContactForm } from '../components/ContactForm';
import { BUSINESS_ADDRESS, BUSINESS_EMAIL, PHONE_NUMBER } from '../constants';
import { Metadata } from '../components/Metadata';
import { contactPageMetadata } from '../data/pageData';

export const ContactPage: React.FC = () => {
  return (
    <>
      <Metadata metadata={contactPageMetadata} />
      <PageWrapper>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-700 text-center mb-6">
          Contact Roadrunner Email Help & Support USA
        </h1>
        <p className="text-lg md:text-xl text-gray-700 text-center max-w-3xl mx-auto mb-10">
          Reach out to our expert team for fast, reliable assistance with all your Roadrunner email issues.
        </p>

        <div className="bg-blue-600 text-white rounded-lg p-6 md:p-8 text-center shadow-lg mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            For Immediate Support, Call Us:
          </h2>
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="text-yellow-300 hover:text-yellow-200 text-4xl sm:text-5xl font-extrabold flex items-center justify-center"
            aria-label="Call Roadrunner Email Support"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mr-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
            </svg>
            {PHONE_NUMBER}
          </a>
          <p className="mt-4 text-lg">Available 24/7 for your convenience.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          {/* Other Contact Info & Optional Features */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Other Ways to Connect</h2>
              <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                {BUSINESS_EMAIL && (
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Email Us</h3>
                      <a href={`mailto:${BUSINESS_EMAIL}`} className="text-blue-600 hover:underline">
                        {BUSINESS_EMAIL}
                      </a>
                    </div>
                  </div>
                )}
                {BUSINESS_ADDRESS && (
                  <div className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 mr-3 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">Our Address</h3>
                      <p className="text-gray-700">{BUSINESS_ADDRESS}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Optional: Live Chat / Request a Call Back */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Need Quicker Help?</h2>
              <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
                <p className="text-gray-700">
                  While our form is convenient, for urgent matters, calling us directly is the fastest way to get support.
                </p>
                {/* Placeholder for Live Chat Widget */}
                <button
                  onClick={() => alert('Live chat functionality is a placeholder.')}
                  className="w-full inline-flex items-center justify-center py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Live Chat (Placeholder)
                </button>
                {/* Placeholder for Request a Call Back */}
                <button
                  onClick={() => alert('Request a Call Back functionality is a placeholder.')}
                  className="w-full inline-flex items-center justify-center py-3 px-6 border border-transparent rounded-md shadow-sm text-lg font-medium text-blue-600 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Request a Call Back (Placeholder)
                </button>
              </div>
            </div>
          </div>
        </div>
      </PageWrapper>
    </>
  );
};
