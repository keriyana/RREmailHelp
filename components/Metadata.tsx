import React, { useEffect } from 'react';
import { PageMetadata } from '../types';

interface MetadataProps {
  metadata: PageMetadata;
}

export const Metadata: React.FC<MetadataProps> = ({ metadata }) => {
  useEffect(() => {
    document.title = metadata.title;
    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
      metaDescriptionTag.setAttribute('content', metadata.description);
    } else {
      const newMetaTag = document.createElement('meta');
      newMetaTag.name = 'description';
      newMetaTag.content = metadata.description;
      document.head.appendChild(newMetaTag);
    }
  }, [metadata]);

  return null; // This component doesn't render anything visible
};
