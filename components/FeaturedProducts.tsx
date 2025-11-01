
import React, { useRef, useState, useEffect } from 'react';
import type { Product } from '../types';
import { ProductCard } from './ProductCard';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface FeaturedProductsProps {
  id: string;
  title: string;
  products: Product[];
  onProductClick: (product: Product) => void;
}

export const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ id, title, products, onProductClick }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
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

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id={id} ref={sectionRef} className={`bg-white py-16 md:py-24 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <div className="container mx-auto px-6 relative">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#38220F]">{title}</h2>
        <div className="relative">
            <div ref={scrollContainerRef} className="flex overflow-x-auto scroll-container space-x-6 pb-4">
            {products.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-72 snap-start">
                    <ProductCard product={product} onProductClick={onProductClick} />
                </div>
            ))}
            </div>
            <button
            onClick={() => scroll('left')}
            className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white transition"
            aria-label="Scroll left"
            >
            <ChevronLeftIcon className="w-6 h-6 text-[#38220F]" />
            </button>
            <button
            onClick={() => scroll('right')}
            className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 bg-white/80 rounded-full p-2 shadow-md hover:bg-white transition"
            aria-label="Scroll right"
            >
            <ChevronRightIcon className="w-6 h-6 text-[#38220F]" />
            </button>
        </div>
      </div>
    </section>
  );
};