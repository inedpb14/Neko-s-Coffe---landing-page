
import React from 'react';
import type { Product } from '../types';
import { HeartIcon } from './icons/HeartIcon';

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick }) => {
  return (
    <div 
      className="bg-white border border-gray-200 rounded-lg shadow-md group overflow-hidden h-full flex flex-col cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
      onClick={() => onProductClick(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onProductClick(product)}
      aria-label={`View details for ${product.name}`}
    >
      <div className="relative">
        <img src={product.imageUrl} alt={product.name} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
        <button 
          onClick={(e) => e.stopPropagation()}
          className="absolute top-3 right-3 bg-white/70 rounded-full p-2 hover:bg-white transition-colors duration-200"
          aria-label="Add to favorites"
        >
          <HeartIcon className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-[#38220F] truncate">{product.name}</h3>
        <p className="text-gray-600 text-sm mt-1 flex-grow line-clamp-2">{product.description}</p>
        <div className="flex justify-between items-center mt-4">
          <p className="text-lg font-semibold text-[#38220F]">Rp. {product.price}K</p>
          <button 
            onClick={(e) => e.stopPropagation()}
            className="px-4 py-2 bg-[#38220F] text-white text-sm font-semibold rounded-md hover:bg-[#5a3d24] transition-colors duration-200"
          >
            Order Now
          </button>
        </div>
      </div>
    </div>
  );
};