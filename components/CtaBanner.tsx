
import React, { useState, useEffect, useRef } from 'react';

interface CtaBannerProps {
  id?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ id }) => {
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
    <section
      id={id}
      ref={sectionRef}
      className={`bg-[#E8D8C3] py-20 relative overflow-hidden transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="absolute -left-20 -top-20 opacity-10">
        <img
          src="./image/coffe-beans.png"
          alt="Coffee beans"
          className="w-64 h-auto"
        />
      </div>
      <div className="absolute -right-20 -bottom-20 opacity-10">
        <img
          src="./image/coffe-beans.png"
          alt="Coffee beans"
          className="w-80 h-auto transform rotate-45"
        />
      </div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-[#38220F]">
          Check out our best coffee beans
        </h2>
        <p className="mt-4 text-lg text-gray-700">
          From Gayo to Toraja, we select the best archipelago coffee beans for
          you to brew at home.
        </p>
        <button className="mt-8 px-10 py-4 bg-[#38220F] text-white font-bold rounded-full hover:bg-[#5a3d24] transition-colors duration-300 shadow-lg">
          Explore our products &raquo;
        </button>
      </div>
    </section>
  );
};