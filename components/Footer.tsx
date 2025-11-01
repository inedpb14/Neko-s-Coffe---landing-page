
import React from 'react';
import { TwitterIcon } from './icons/TwitterIcon';
import { FacebookIcon } from './icons/FacebookIcon';
import { InstagramIcon } from './icons/InstagramIcon';
import { LinkedinIcon } from './icons/LinkedinIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2d1b0c] text-gray-300 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-white font-serif mb-4">COFFEE</h3>
            <p className="text-sm">Experience the art of coffee with our premium, hand-picked beans from around the world.</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">PRIVACY</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Terms of use</a></li>
              <li><a href="#" className="hover:text-white">Privacy policy</a></li>
              <li><a href="#" className="hover:text-white">Cookies</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">SERVICES</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Shop</a></li>
              <li><a href="#" className="hover:text-white">Order ahead</a></li>
              <li><a href="#" className="hover:text-white">Menu</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-4">ABOUT US</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Find a location</a></li>
              <li><a href="#" className="hover:text-white">About us</a></li>
              <li><a href="#" className="hover:text-white">Our story</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">SOCIAL MEDIA</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white opacity-50 cursor-not-allowed pointer-events-none"><TwitterIcon className="w-6 h-6" /></a>
              <a href="#" className="hover:text-white opacity-50 cursor-not-allowed pointer-events-none"><FacebookIcon className="w-6 h-6" /></a>
              <a href="#" className="hover:text-white opacity-50 cursor-not-allowed pointer-events-none"><InstagramIcon className="w-6 h-6" /></a>
              <a href="#" className="hover:text-white opacity-50 cursor-not-allowed pointer-events-none"><LinkedinIcon className="w-6 h-6" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Neko's Coffee. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};