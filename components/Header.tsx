
import React, { useState, useEffect } from 'react';
import { SearchIcon } from './icons/SearchIcon';

const navItems = [
    { name: 'HOME', href: '#home' },
    { name: 'COFFEE', href: '#coffee' },
    { name: 'BAKERY', href: '#dessert' },
    { name: 'SHOP', href: '#shop' },
    { name: 'ABOUT', href: '#testimonials' },
];


export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        isScrolled
          ? "shadow-lg bg-[#38220F]/95 backdrop-blur-sm"
          : "bg-[#38220F]"
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white font-serif">
          Neko's Coffe
        </h1>
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-white hover:text-[#E8D8C3] transition-colors duration-200 text-sm font-medium tracking-wider"
            >
              {item.name}
            </a>
          ))}
          {/* <a href="#" className="text-white hover:text-[#E8D8C3] transition-colors duration-200 text-sm font-medium tracking-wider opacity-50 cursor-not-allowed pointer-events-none">
            LOGIN
          </a> */}
        </nav>
        <div className="flex items-center">
          <button
            className="text-white hover:text-[#E8D8C3] transition-colors duration-200 opacity-50 cursor-not-allowed"
            disabled
          >
            <SearchIcon className="w-5 h-5" />
          </button>
          <button className="md:hidden ml-4 text-white">
            {/* Hamburger Icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};