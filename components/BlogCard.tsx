import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <Link to={`/blog/${post.slug}`} className="block">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-48 object-cover object-center"
          loading="lazy"
        />
        <div className="p-6">
          <h3 className="text-xl font-bold text-blue-700 mb-2 hover:text-blue-800">
            {post.title}
          </h3>
          <p className="text-gray-600 text-sm mb-3">
            By {post.author} on {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p className="text-gray-700 text-base line-clamp-3">{post.metaDescription}</p>
          <span className="mt-4 inline-block text-blue-600 hover:text-blue-700 font-semibold">
            Read More &rarr;
          </span>
        </div>
      </Link>
    </div>
  );
};
