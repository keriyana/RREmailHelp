import React from 'react';
import { ServiceCategory } from '../types';
import { CTAButton } from './CTAButton';

interface ServiceCardProps {
  service: ServiceCategory;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden flex flex-col">
      {service.imageUrl && (
        <img
          src={service.imageUrl}
          alt={service.title}
          className="w-full h-48 object-cover object-center"
          loading="lazy"
        />
      )}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-blue-700 mb-3">{service.title}</h3>
          <p className="text-gray-600 mb-4">{service.description}</p>
        </div>
        <div className="mt-auto">
          <CTAButton text="Call for Support" />
        </div>
      </div>
    </div>
  );
};
