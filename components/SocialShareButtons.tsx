import React from 'react';
import { SOCIAL_SHARE_LINKS } from '../constants';

interface SocialShareButtonsProps {
  url: string;
  title: string;
}

export const SocialShareButtons: React.FC<SocialShareButtonsProps> = ({ url, title }) => {
  return (
    <div className="flex space-x-4 mt-6">
      <h3 className="font-semibold text-lg text-gray-700 mr-2">Share:</h3>
      <a
        href={SOCIAL_SHARE_LINKS.facebook(url, title)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800"
        aria-label="Share on Facebook"
      >
        <svg fill="currentColor" className="h-6 w-6" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.271 0-4.192 1.549-4.192 4.002v2.998z" />
        </svg>
      </a>
      <a
        href={SOCIAL_SHARE_LINKS.twitter(url, title)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-400 hover:text-blue-600"
        aria-label="Share on Twitter/X"
      >
        <svg fill="currentColor" className="h-6 w-6" viewBox="0 0 24 24">
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.791-1.574 2.164-2.723-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.594 0-6.505 2.917-6.505 6.504 0 .508.058 1.002.162 1.474-5.414-.272-10.211-2.87-13.404-6.839-.565.972-.885 2.09-.885 3.298 0 2.278 1.159 4.288 2.919 5.464-.856-.026-1.672-.262-2.388-.662v.081c0 3.176 2.253 5.827 5.232 6.43-.549.145-1.13.235-1.729.235-.447 0-.883-.044-1.304-.124.832 2.577 3.264 4.45 6.136 4.45 0-.026 0-.051 0-.077 2.148 1.767 4.965 2.81 7.942 2.81-9.58 0-14.852-8.008-14.852-14.852 0-.332.034-.663.078-.993 1.018.729 2.193 1.304 3.487 1.626z" />
        </svg>
      </a>
      <a
        href={SOCIAL_SHARE_LINKS.linkedin(url, title)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-700 hover:text-blue-900"
        aria-label="Share on LinkedIn"
      >
        <svg fill="currentColor" className="h-6 w-6" viewBox="0 0 24 24">
          <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38-.109-2.5 2.48-2.5s2.48 1.119 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.961v16h4.961v-8.399c0-4.67 6.022-4.759 6.022 0v8.399h4.937v-9.17c0-7.003-4.148-10.126-9.746-10.126z" />
        </svg>
      </a>
    </div>
  );
};
