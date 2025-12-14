import React from 'react';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-bn-navy text-white pt-12 pb-6 mt-16 font-sans">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Column 1 */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4 tracking-wide">Customer Service</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white hover:underline">Contact Us</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Track Your Order</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Shipping Information</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Help & FAQs</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4 tracking-wide">Education</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white hover:underline">Diamond Guide</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Metal Education</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Engagement Ring Guide</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Size Guide</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4 tracking-wide">About Blue Nile</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white hover:underline">Our Story</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Quality & Value</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Careers</a></li>
              <li><a href="#" className="hover:text-white hover:underline">Locations</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Social */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4 tracking-wide">Stay in the Loop</h4>
            <p className="text-sm text-gray-300 mb-4">Sign up for offers and updates.</p>
            <div className="flex mb-6">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full px-3 py-2 text-gray-800 focus:outline-none rounded-l-sm"
              />
              <button className="bg-bn-accent px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-[#8e7855] transition-colors rounded-r-sm">
                Join
              </button>
            </div>
            <div className="flex space-x-4">
              <Instagram size={20} className="hover:text-gray-300 cursor-pointer" />
              <Facebook size={20} className="hover:text-gray-300 cursor-pointer" />
              <Twitter size={20} className="hover:text-gray-300 cursor-pointer" />
              <Youtube size={20} className="hover:text-gray-300 cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} Blue Nile Inc. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms & Conditions</a>
            <a href="#" className="hover:text-white">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
