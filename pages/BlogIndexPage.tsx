import React from 'react';
import { PageWrapper } from '../components/PageWrapper';
import { blogPosts } from '../data/blogPosts';
import { BlogCard } from '../components/BlogCard';
import { CTAButton } from '../components/CTAButton';
import { PHONE_NUMBER } from '../constants';
import { Metadata } from '../components/Metadata';
import { blogIndexPageMetadata } from '../data/pageData';

export const BlogIndexPage: React.FC = () => {
  return (
    <>
      <Metadata metadata={blogIndexPageMetadata} />
      {/* Blog Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-500 text-white py-16 md:py-20 text-center">
        <PageWrapper>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4">
            Roadrunner Email Help Articles & Guides
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 opacity-90">
            Find solutions, tips, and troubleshooting steps for common Roadrunner email issues. Empower yourself with knowledge!
          </p>
          <CTAButton text={`Need Urgent Help? Call ${PHONE_NUMBER}`} className="bg-yellow-400 text-blue-800 hover:bg-yellow-500" />
        </PageWrapper>
      </section>

      {/* Blog Posts Grid */}
      <PageWrapper className="pt-8 md:pt-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 text-center mb-10">
          Latest Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        {/* General CTA Section */}
        <section className="bg-gray-100 rounded-lg p-8 md:p-12 text-center shadow-inner mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">
            Still Can't Find Your Answer?
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            Our comprehensive articles cover many topics, but sometimes a direct conversation is best.
          </p>
          <CTAButton large />
        </section>
      </PageWrapper>
    </>
  );
};
