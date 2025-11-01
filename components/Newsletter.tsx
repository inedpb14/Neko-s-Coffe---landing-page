
import React, { useState, useEffect, useRef } from 'react';
import { MailIcon } from './icons/MailIcon';

export const Newsletter: React.FC = () => {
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

  return (
    <section ref={sectionRef} className={`bg-[#E8D8C3] py-20 relative transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#38220F]">Join in and get 15% Off!</h2>
        <p className="mt-2 text-gray-700">Subscribe to our newsletter and get 15% off discount code.</p>
        <form className="mt-8 max-w-md mx-auto flex items-center bg-white p-2 rounded-full shadow-md">
          <MailIcon className="w-5 h-5 text-gray-400 ml-4" />
          <input 
            type="email" 
            placeholder="Email address" 
            className="w-full py-2 px-4 bg-transparent text-gray-700 focus:outline-none" 
          />
          <button type="submit" className="px-6 py-3 bg-[#38220F] text-white font-semibold rounded-full hover:bg-[#5a3d24] transition-colors duration-300 flex-shrink-0">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};