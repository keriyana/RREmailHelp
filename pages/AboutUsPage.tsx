import React from 'react';
import { PageWrapper } from '../components/PageWrapper';
import { CTAButton } from '../components/CTAButton';
import { PHONE_NUMBER } from '../constants';
import { Metadata } from '../components/Metadata';
import { aboutUsPageMetadata } from '../data/pageData';

export const AboutUsPage: React.FC = () => {
  return (
    <>
      <Metadata metadata={aboutUsPageMetadata} />
      <PageWrapper>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-700 text-center mb-10">
          About RR Email Help & Support USA
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="lg:order-2">
            <img
              src="https://picsum.photos/id/1025/800/500"
              alt="People working on computers"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:order-1">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Your Independent Roadrunner Email Specialists
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              RR Email Help & Support USA is an independent technical support service dedicated to assisting Roadrunner Email users across the United States. We understand the critical role email plays in your daily life, and our mission is to provide efficient, reliable, and user-friendly solutions to all your Roadrunner email challenges.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We are not affiliated with Roadrunner or Spectrum but operate as a trusted, third-party support provider focused solely on resolving your issues with expertise and a customer-first approach.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="lg:order-1">
            <img
              src="https://picsum.photos/id/1043/800/500"
              alt="Customer support team"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          <div className="lg:order-2">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Our Commitment: Trust, Reliability & Fast Service
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              We pride ourselves on offering a transparent, trustworthy service. Our team of highly skilled technicians possesses deep expertise in all aspects of Roadrunner email, from complex configuration to troubleshooting obscure errors. When you call us, you're connecting with a friendly professional ready to provide fast, effective support.
            </p>
            <ul className="list-disc list-inside text-lg text-gray-700 space-y-2">
              <li>**Reliable Solutions:** We aim for long-term fixes, not just quick patches.</li>
              <li>**Expert Technicians:** Our staff are knowledgeable in all Roadrunner email systems.</li>
              <li>**24/7 Availability:** Extended support hours mean help is always just a call away.</li>
              <li>**Customer-Friendly Service:** We explain solutions in clear, non-technical terms.</li>
            </ul>
          </div>
        </div>

        {/* Call to Action Section */}
        <section className="bg-blue-600 text-white rounded-lg p-8 md:p-12 text-center shadow-xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Ready for Instant Roadrunner Email Support?
          </h2>
          <p className="text-lg md:text-xl mb-8">
            Don't waste another minute struggling with email issues. Our dedicated team is ready to provide the assistance you need, whenever you need it.
          </p>
          <CTAButton large text={`Call Our Experts Now ${PHONE_NUMBER}`} className="bg-white text-blue-600 hover:bg-gray-100" />
        </section>
      </PageWrapper>
    </>
  );
};
