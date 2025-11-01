
import React, { useState, useEffect, useRef } from 'react';
import { HotCoffeeIcon } from './icons/HotCoffeeIcon';
import { ColdCoffeeIcon } from './icons/ColdCoffeeIcon';
import { TakeawayCupIcon } from './icons/TakeawayCupIcon';
import { DessertIcon } from './icons/DessertIcon';

const categories = [
  { name: 'Hot Coffee', icon: <HotCoffeeIcon className="w-12 h-12" /> },
  { name: 'Cold Coffee', icon: <ColdCoffeeIcon className="w-12 h-12" /> },
  { name: 'Cup Coffee', icon: <TakeawayCupIcon className="w-12 h-12" /> },
  { name: 'Dessert', icon: <DessertIcon className="w-12 h-12" /> },
];

export const Categories: React.FC = () => {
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
    <section ref={sectionRef} className={`bg-[#D2B48C] py-12 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((category) => (
            <div key={category.name} className="flex flex-col items-center group">
              <div className="text-[#38220F] group-hover:text-white transition-colors duration-300">
                {category.icon}
              </div>
              <p className="mt-4 font-semibold text-[#38220F] group-hover:text-white transition-colors duration-300">{category.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};