import React, { useState, useMemo, useEffect } from 'react';
import { FilterSidebar } from './FilterSidebar';
import { ProductGrid } from './ProductGrid';
import { PRODUCTS, INITIAL_FILTERS } from '../constants';
import { FilterState, Category } from '../types';
import { Filter } from 'lucide-react';

interface CatalogProps {
  initialCategory?: Category;
}

export const Catalog: React.FC<CatalogProps> = ({ initialCategory }) => {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Update filters when initialCategory changes (navigation)
  useEffect(() => {
    if (initialCategory) {
      setFilters(prev => ({
        ...INITIAL_FILTERS,
        categories: [initialCategory]
      }));
    } else {
        setFilters(INITIAL_FILTERS);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Category Filter
      if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
        return false;
      }
      // Material Filter
      if (filters.materials.length > 0 && !filters.materials.includes(product.material)) {
        return false;
      }
      // Price Filter
      if (product.price < filters.minPrice || (filters.maxPrice > 0 && product.price > filters.maxPrice)) {
        return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12 animate-fade-in">
        {/* Breadcrumbs / Header area for catalog */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b border-gray-200 pb-4">
        <div>
            <h1 className="text-3xl font-serif text-bn-navy font-bold mb-2">
                {initialCategory ? `${initialCategory} Collection` : 'All Fine Jewelry'}
            </h1>
            <p className="text-gray-500 text-sm">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'Item' : 'Items'} Found
            </p>
        </div>
        
        {/* Mobile Filter Toggle */}
        <button 
            className="mt-4 md:mt-0 lg:hidden flex items-center gap-2 border border-gray-300 px-4 py-2 text-sm uppercase font-bold tracking-wider hover:bg-gray-50"
            onClick={() => setIsMobileFilterOpen(true)}
        >
            <Filter size={16} /> Filters
        </button>
        </div>

        <div className="flex">
        {/* Sidebar */}
        <FilterSidebar 
            filters={filters} 
            setFilters={setFilters} 
            isOpen={isMobileFilterOpen}
            onClose={() => setIsMobileFilterOpen(false)}
        />

        {/* Main Content */}
        <div className="flex-1 w-full">
            <ProductGrid products={filteredProducts} />
        </div>
        </div>
    </div>
  );
};
