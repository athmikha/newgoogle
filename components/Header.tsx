import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from 'lucide-react';
import { NAVIGATION_MENU } from '../constants';
import { Category } from '../types';

interface HeaderProps {
  onNavigate: (category?: Category) => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onGoHome }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 font-sans">
      {/* Top Bar */}
      <div className="bg-bn-navy text-white text-xs py-2 text-center tracking-wide cursor-pointer" onClick={onGoHome}>
        <span className="font-semibold">FREE OVERNIGHT SHIPPING</span> ON ALL ORDERS.
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4 md:py-6 relative z-20 bg-white">
        <div className="flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-bn-navy"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <div className="flex-shrink-0 md:ml-0 ml-2">
            <button onClick={onGoHome} className="text-2xl md:text-3xl font-serif font-bold text-bn-navy tracking-tight">
              BLUE NILE
            </button>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8 relative">
            <input 
              type="text" 
              placeholder="Search for diamonds, rings, and jewelry..." 
              className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-none focus:outline-none focus:border-bn-navy placeholder-gray-400 text-sm"
            />
            <button className="absolute right-0 top-0 h-full px-3 text-bn-navy">
              <Search size={20} />
            </button>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-4 md:space-x-6 text-bn-navy">
            <button className="hidden md:flex items-center hover:text-bn-accent transition-colors">
              <User size={24} strokeWidth={1.5} />
              <span className="hidden lg:block ml-2 text-sm font-semibold">Sign In</span>
            </button>
            <button className="flex items-center hover:text-bn-accent transition-colors">
              <Heart size={24} strokeWidth={1.5} />
            </button>
            <button className="flex items-center hover:text-bn-accent transition-colors relative">
              <ShoppingBag size={24} strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 bg-bn-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>
        </div>

        {/* Search Bar (Mobile) */}
        <div className="md:hidden mt-4 relative">
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-none focus:outline-none text-sm"
            />
            <button className="absolute right-0 top-0 h-full px-3 text-bn-navy">
              <Search size={18} />
            </button>
        </div>
      </div>

      {/* Navigation Links (Desktop) */}
      <nav className="hidden md:block border-t border-gray-100 relative z-10">
        <div className="container mx-auto">
          <ul className="flex justify-center space-x-8 text-sm font-semibold text-gray-700 tracking-wide">
            {NAVIGATION_MENU.map((item) => (
              <li key={item.label} className="group py-3 cursor-pointer">
                <span 
                  className="hover:text-bn-accent border-b-2 border-transparent hover:border-bn-accent pb-1 transition-all flex items-center"
                  onClick={() => onNavigate(item.defaultCategory)}
                >
                  {item.label.toUpperCase()}
                </span>
                
                {/* Mega Menu / Dropdown */}
                <div className="absolute left-0 top-full w-full bg-white shadow-xl border-t border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top p-8">
                  <div className="container mx-auto grid grid-cols-4 gap-8">
                     <div className="col-span-1">
                        <h4 className="font-serif font-bold text-bn-navy text-lg mb-4">{item.label}</h4>
                        <ul className="space-y-3">
                          {item.subCategories.map((sub, idx) => (
                            <li key={idx}>
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onNavigate(sub.filterCategory);
                                }}
                                className="text-gray-600 hover:text-bn-accent hover:underline text-sm text-left w-full"
                              >
                                {sub.name}
                              </button>
                            </li>
                          ))}
                        </ul>
                     </div>
                     {/* Decorative Images for Mega Menu */}
                     <div className="col-span-3 grid grid-cols-2 gap-4">
                        <div className="bg-gray-100 h-48 rounded flex items-center justify-center text-gray-400">
                          Feature Image 1
                        </div>
                        <div className="bg-gray-100 h-48 rounded flex items-center justify-center text-gray-400">
                          Feature Image 2
                        </div>
                     </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-white overflow-y-auto">
          <div className="p-4 flex justify-between items-center border-b border-gray-200">
             <span className="font-serif font-bold text-xl text-bn-navy">Menu</span>
             <button onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
          </div>
          <div className="flex flex-col">
           {NAVIGATION_MENU.map((item) => (
            <div key={item.label} className="border-b border-gray-100">
               <button 
                 className="w-full text-left font-semibold text-gray-800 py-4 px-6 flex justify-between items-center"
                 onClick={() => {
                   onNavigate(item.defaultCategory);
                   setIsMobileMenuOpen(false);
                 }}
               >
                 {item.label}
                 <ChevronDown size={16} className="text-gray-400"/>
               </button>
               <div className="bg-gray-50 px-6 py-2">
                 {item.subCategories.map((sub, idx) => (
                    <button 
                      key={idx}
                      className="block w-full text-left py-2 text-sm text-gray-600"
                      onClick={() => {
                        onNavigate(sub.filterCategory);
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      {sub.name}
                    </button>
                 ))}
               </div>
            </div>
          ))}
          </div>
        </div>
      )}
    </header>
  );
};
