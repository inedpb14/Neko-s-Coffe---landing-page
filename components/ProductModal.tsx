
import React, { useEffect, useRef } from 'react';
import type { Product } from '../types';
import { XIcon } from './icons/XIcon';

interface ProductModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    // Disable body scroll
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    
    const handleClickOutside = (event: MouseEvent) => {
        if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
            onClose();
        }
    };

    // Add event listeners after a short delay to prevent immediate close on click
    const timer = setTimeout(() => {
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handleClickOutside);
    }, 100);

    return () => {
      // Re-enable body scroll
      document.body.style.overflow = 'auto';
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
      <div ref={modalRef} className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden transform animate-scale-in">
        <div className="w-full md:w-1/2 h-64 md:h-auto overflow-hidden">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="w-full md:w-1/2 p-8 flex flex-col relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-800 transition-colors" aria-label="Close modal">
            <XIcon className="w-6 h-6" />
          </button>
          <h2 id="product-modal-title" className="text-3xl font-bold text-[#38220F] mb-4">{product.name}</h2>
          <div className="flex-grow overflow-y-auto pr-4 -mr-4">
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>
          <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
            <p className="text-2xl font-bold text-[#38220F]">Rp. {product.price}K</p>
            <button className="px-6 py-3 bg-[#38220F] text-white font-semibold rounded-md hover:bg-[#5a3d24] transition-colors duration-200">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
