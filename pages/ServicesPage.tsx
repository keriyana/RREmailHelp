import React from 'react';
import { PageWrapper } from '../components/PageWrapper';
import { CTAButton } from '../components/CTAButton';
import { serviceCategories, servicesPageMetadata } from '../data/pageData';
import { ServiceCard } from '../components/ServiceCard';
import { Metadata } from '../components/Metadata';
import { PHONE_NUMBER } from '../constants';

export const ServicesPage: React.FC = () => {
  return (
    <>
      <Metadata metadata={servicesPageMetadata} />
      <PageWrapper>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-700 text-center mb-10">
          Our Expert Roadrunner Email Support Services
        </h1>
        <p className="text-lg md:text-xl text-gray-700 text-center max-w-3xl mx-auto mb-12">
          We offer a comprehensive range of technical support services tailored specifically for Roadrunner Email users across the USA. Whatever your issue, our dedicated team is here to help you resolve it quickly and efficiently.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Global CTA Section */}
        <section className="bg-blue-600 text-white rounded-lg p-8 md:p-12 text-center shadow-xl mt-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Need Immediate Assistance with Your Roadrunner Email?
          </h2>
          <p className="text-lg md:text-xl mb-8">
            Don't see your specific problem listed or need help right away? Our experts are available 24/7 to provide instant support.
          </p>
          <CTAButton large text={`Speak to an Expert Now ${PHONE_NUMBER}`} className="bg-white text-blue-600 hover:bg-gray-100" />
        </section>
      </PageWrapper>
    </>
  );
};
