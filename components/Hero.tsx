import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-[#f4f4f4] w-full overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-24 flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 z-10 md:pr-12 text-center md:text-left mb-8 md:mb-0">
          <span className="text-bn-accent uppercase tracking-[0.2em] text-xs font-bold mb-3 block">
            New Arrivals
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-bn-navy leading-tight mb-6">
            Elegance in Every Detail
          </h1>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 font-light text-lg">
            Discover our latest collection of handcrafted jewelry, designed to capture the light and your heart.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-bn-navy text-white px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-bn-hover transition-all shadow-md">
              Shop Rings
            </button>
            <button className="bg-white text-bn-navy border border-bn-navy px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-gray-50 transition-all">
              Shop Gifts
            </button>
          </div>
        </div>

        {/* Image Content (Abstract Jewelry Representation) */}
        <div className="w-full md:w-1/2 relative h-64 md:h-96">
            <img 
                src="https://picsum.photos/800/600?grayscale" 
                alt="Luxury Jewelry" 
                className="w-full h-full object-cover shadow-xl"
            />
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-bn-accent opacity-20 hidden md:block"></div>
            <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-bn-navy opacity-10 hidden md:block"></div>
        </div>
      </div>
    </div>
  );
};
