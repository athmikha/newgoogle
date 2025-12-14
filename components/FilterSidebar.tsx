import React from 'react';
import { Category, Material, FilterState } from '../types';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  isOpen: boolean;
  onClose: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({ filters, setFilters, isOpen, onClose }) => {
  
  const toggleCategory = (cat: Category) => {
    setFilters(prev => {
      const exists = prev.categories.includes(cat);
      return {
        ...prev,
        categories: exists ? prev.categories.filter(c => c !== cat) : [...prev.categories, cat]
      };
    });
  };

  const toggleMaterial = (mat: Material) => {
    setFilters(prev => {
      const exists = prev.materials.includes(mat);
      return {
        ...prev,
        materials: exists ? prev.materials.filter(m => m !== mat) : [...prev.materials, mat]
      };
    });
  };

  const SidebarContent = () => (
    <div className="flex flex-col space-y-8">
       {/* Price Filter */}
       <div>
        <h3 className="font-serif font-bold text-gray-900 mb-4 flex justify-between items-center">
          Price
        </h3>
        <div className="flex items-center space-x-2 text-sm">
            <input 
              type="number" 
              value={filters.minPrice}
              onChange={(e) => setFilters({...filters, minPrice: Number(e.target.value)})}
              className="w-20 border border-gray-300 p-2 text-center"
              placeholder="Min"
            />
            <span className="text-gray-400">-</span>
            <input 
              type="number" 
              value={filters.maxPrice}
              onChange={(e) => setFilters({...filters, maxPrice: Number(e.target.value)})}
              className="w-20 border border-gray-300 p-2 text-center"
              placeholder="Max"
            />
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="font-serif font-bold text-gray-900 mb-4">Category</h3>
        <div className="space-y-3">
          {Object.values(Category).map((cat) => (
            <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
              <div className={`w-4 h-4 border border-gray-300 flex items-center justify-center transition-colors ${filters.categories.includes(cat) ? 'bg-bn-navy border-bn-navy' : 'group-hover:border-bn-navy'}`}>
                {filters.categories.includes(cat) && <div className="w-2 h-2 bg-white" />}
              </div>
              <input 
                type="checkbox" 
                className="hidden"
                checked={filters.categories.includes(cat)}
                onChange={() => toggleCategory(cat)}
              />
              <span className={`text-sm ${filters.categories.includes(cat) ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Material Filter */}
      <div>
        <h3 className="font-serif font-bold text-gray-900 mb-4">Material</h3>
        <div className="space-y-3">
          {Object.values(Material).map((mat) => (
            <label key={mat} className="flex items-center space-x-3 cursor-pointer group">
               <div className={`w-4 h-4 border border-gray-300 flex items-center justify-center transition-colors ${filters.materials.includes(mat) ? 'bg-bn-navy border-bn-navy' : 'group-hover:border-bn-navy'}`}>
                {filters.materials.includes(mat) && <div className="w-2 h-2 bg-white" />}
              </div>
              <input 
                type="checkbox" 
                className="hidden"
                checked={filters.materials.includes(mat)}
                onChange={() => toggleMaterial(mat)}
              />
              <span className={`text-sm ${filters.materials.includes(mat) ? 'text-gray-900 font-semibold' : 'text-gray-600'}`}>{mat}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0 pr-8">
        <SidebarContent />
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="absolute inset-0 bg-black/50" onClick={onClose}></div>
          <div className="relative w-80 bg-white h-full shadow-xl p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-serif font-bold text-bn-navy">Filters</h2>
                <button onClick={onClose}><X /></button>
            </div>
            <SidebarContent />
            <div className="mt-8 pt-6 border-t border-gray-100">
                <button 
                    onClick={onClose}
                    className="w-full bg-bn-navy text-white py-3 uppercase tracking-widest font-bold text-sm"
                >
                    Show Results
                </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
