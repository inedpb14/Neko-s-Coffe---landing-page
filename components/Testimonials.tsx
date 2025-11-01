
import React, { useState, useEffect, useRef } from 'react';
import type { Testimonial } from '../types';
import { TestimonialCard } from './TestimonialCard';

interface TestimonialsProps {
  id?: string;
  testimonials: Testimonial[];
}

export const Testimonials: React.FC<TestimonialsProps> = ({ id, testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        },
        { threshold: 0.1 }
    );
    
    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
        if (currentRef) {
            observer.unobserve(currentRef);
        }
    };
  }, []);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  const testimonialsInGroups = [];
  for (let i = 0; i < testimonials.length; i += 3) {
      testimonialsInGroups.push(testimonials.slice(i, i + 3));
  }

  return (
    <section id={id} ref={sectionRef} className={`bg-white py-16 md:py-24 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-script text-2xl text-[#8B4513]">Come and join</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#38220F]">Our Happy Customers</h2>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
            {testimonialsInGroups.map((group, index) => (
              <div key={index} className="w-full flex-shrink-0">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     {group.map(t => <TestimonialCard key={t.id} testimonial={t} />)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center space-x-2 mt-8">
          {testimonialsInGroups.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-3 h-3 rounded-full transition-colors ${currentIndex === index ? 'bg-[#38220F]' : 'bg-gray-300'}`}
              aria-label={`Go to slide ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};