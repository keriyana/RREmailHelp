import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageWrapper } from '../components/PageWrapper';
import { blogPosts } from '../data/blogPosts';
import { CTAButton } from '../components/CTAButton';
import { SocialShareButtons } from '../components/SocialShareButtons';
import { Metadata } from '../components/Metadata';
import { PHONE_NUMBER } from '../constants';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <PageWrapper>
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold text-red-600 mb-4">Post Not Found</h1>
          <p className="text-lg text-gray-700 mb-6">
            The blog post you are looking for does not exist.
          </p>
          <Link to="/blog" className="text-blue-600 hover:underline text-xl font-semibold">
            &larr; Back to Blog
          </Link>
        </div>
      </PageWrapper>
    );
  }

  // Helper function to convert markdown-like headers to actual HTML headings
  const renderContentWithHeadings = (markdown: string) => {
    return markdown.split('\n').map((line, index) => {
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl md:text-3xl font-bold text-gray-800 mt-8 mb-4">{line.substring(3)}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl md:text-2xl font-bold text-gray-700 mt-6 mb-3">{line.substring(4)}</h3>;
      }
      if (line.startsWith('*   ')) {
        return <li key={index} className="ml-6 text-gray-700 list-disc">{line.substring(4)}</li>;
      }
      return <p key={index} className="mb-4 text-gray-700 leading-relaxed">{line}</p>;
    });
  };

  const currentUrl = window.location.href; // For social sharing

  return (
    <>
      <Metadata metadata={{ title: post.title, description: post.metaDescription }} />
      <PageWrapper className="max-w-4xl">
        <article className="bg-white p-6 md:p-8 rounded-lg shadow-md">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-64 md:h-80 object-cover object-center rounded-lg mb-8"
            loading="lazy"
          />
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-700 mb-4 leading-tight">
            {post.title}
          </h1>
          <p className="text-gray-600 text-md mb-6 border-b pb-4">
            By <span className="font-semibold">{post.author}</span> on {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="prose prose-lg max-w-none">
            {renderContentWithHeadings(post.content)}
          </div>

          <div className="mt-10 border-t pt-6 flex flex-col sm:flex-row justify-between items-center">
            <Link to="/blog" className="text-blue-600 hover:underline text-lg font-semibold mb-4 sm:mb-0">
              &larr; Back to all articles
            </Link>
            <SocialShareButtons url={currentUrl} title={post.title} />
          </div>
        </article>

        {/* Persistent Call to Action */}
        <div className="text-center mt-12 bg-blue-600 text-white p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Did This Article Help? Get Live Support!
          </h2>
          <p className="text-lg md:text-xl mb-6">
            If your issue isn't fully resolved or you need personalized assistance, our experts are ready to help.
          </p>
          <CTAButton large text={`Call Our Team Now ${PHONE_NUMBER}`} className="bg-yellow-400 text-blue-800 hover:bg-yellow-500" />
        </div>
      </PageWrapper>
    </>
  );
};
