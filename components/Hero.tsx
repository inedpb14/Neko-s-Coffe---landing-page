
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-[60vh] md:h-[80vh] bg-cover bg-center text-white" style={{ backgroundImage: `url('./image/banner.jpg')` }}>
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <p className="text-lg md:text-xl mb-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>Welcome!</p>
        <h2 className="text-4xl md:text-6xl font-bold leading-tight animate-fade-in-up" style={{ animationDelay: '0.4s' }}>We serve the richest coffee <br/> in the city!</h2>
        <button className="mt-8 px-8 py-3 bg-transparent border-2 border-white rounded-full font-semibold hover:bg-white hover:text-[#38220F] transition-all duration-300 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          Order Now
        </button>
      </div>
    </section>
  );
};