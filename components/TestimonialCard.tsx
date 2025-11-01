
import React from 'react';
import type { Testimonial } from '../types';
import { StarIcon } from './icons/StarIcon';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center mb-4">
        <img src={testimonial.imageUrl} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
        <div className="ml-4">
          <h4 className="font-bold text-[#38220F]">{testimonial.name}</h4>
          <p className="text-sm text-gray-500">{testimonial.title}</p>
        </div>
      </div>
      <div className="flex mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <StarIcon key={i} className="w-5 h-5 text-yellow-500" />
        ))}
        {Array.from({ length: 5 - testimonial.rating }).map((_, i) => (
          <StarIcon key={i} className="w-5 h-5 text-gray-300" />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed">{testimonial.quote}</p>
    </div>
  );
};
