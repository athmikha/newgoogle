import React, { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { GeminiAdvisor } from './components/GeminiAdvisor';
import { Category } from './types';

type View = 'HOME' | 'CATALOG';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('HOME');
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>(undefined);

  const handleNavigate = (category?: Category) => {
    setSelectedCategory(category);
    setCurrentView('CATALOG');
    window.scrollTo(0, 0);
  };

  const handleGoHome = () => {
    setCurrentView('HOME');
    setSelectedCategory(undefined);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header onNavigate={handleNavigate} onGoHome={handleGoHome} />
      
      <main className="flex-grow">
        {currentView === 'HOME' ? (
          <>
            <Hero />
            {/* Featured Section for Home Page */}
            <div className="container mx-auto px-4 py-16 text-center">
               <h2 className="text-3xl font-serif text-bn-navy font-bold mb-8">Shop by Category</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[Category.Rings, Category.Earrings, Category.Necklaces, Category.Bracelets].map(cat => (
                      <div 
                        key={cat} 
                        onClick={() => handleNavigate(cat)}
                        className="cursor-pointer group relative h-64 bg-gray-100 flex items-center justify-center overflow-hidden"
                      >
                         <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors z-10"></div>
                         <img src={`https://picsum.photos/400/600?random=${cat}`} className="absolute inset-0 w-full h-full object-cover" alt={cat} />
                         <span className="relative z-20 text-white font-serif text-2xl font-bold tracking-wide border-b-2 border-transparent group-hover:border-white transition-all">
                             {cat}
                         </span>
                      </div>
                  ))}
               </div>
            </div>
          </>
        ) : (
          <Catalog initialCategory={selectedCategory} />
        )}
      </main>

      <Footer />
      <GeminiAdvisor />
    </div>
  );
};

export default App;
