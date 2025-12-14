import React from 'react';
import { Product } from '../types';
import { Heart, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="group flex flex-col h-full bg-white hover:shadow-xl transition-shadow duration-300 cursor-pointer border border-transparent hover:border-gray-100 p-2">
      <div className="relative overflow-hidden w-full pt-[100%] bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isNew && (
            <span className="bg-white text-bn-navy text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-sm">New</span>
          )}
          {product.isBestSeller && (
            <span className="bg-bn-accent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wider shadow-sm">Best Seller</span>
          )}
        </div>

        {/* Favorite Icon */}
        <button className="absolute top-2 right-2 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:text-bn-accent">
          <Heart size={16} />
        </button>
        
        {/* Quick View Button (Desktop) */}
        <div className="absolute bottom-0 left-0 w-full p-4 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
            <button className="w-full bg-white/90 backdrop-blur-sm text-bn-navy py-2 text-sm font-bold uppercase tracking-wider hover:bg-bn-navy hover:text-white transition-colors border border-gray-200">
                Quick View
            </button>
        </div>
      </div>

      <div className="flex flex-col flex-grow pt-4 px-2 pb-2 text-center">
        <h3 className="text-sm text-gray-900 font-semibold mb-1 line-clamp-2 group-hover:text-bn-navy/80 transition-colors font-serif">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mb-2">{product.material}</p>
        
        {/* Ratings */}
        <div className="flex justify-center items-center gap-1 mb-2">
            <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={10} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={1} />
                ))}
            </div>
            <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>

        <div className="mt-auto">
          <span className="text-gray-900 font-bold font-sans">${product.price.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
