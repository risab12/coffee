
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants.tsx';

const Menu: React.FC = () => {
  const categories = ['All', 'Coffee', 'Tea', 'Pastries', 'Snacks'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-24 lg:pt-32">
      <section className="py-16 bg-amber-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-7xl font-bold serif mb-4">Our Menu</h1>
          <p className="text-amber-100/70 text-lg max-w-2xl mx-auto">
            From the finest mountain-grown beans to artisanal bakes, explore the flavors of The 4 Stories.
          </p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
           <img src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Background" />
        </div>
      </section>

      {/* Menu Categories */}
      <section className="sticky top-[64px] md:top-[80px] z-40 bg-white/95 backdrop-blur-md border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center space-x-2 md:space-x-8 overflow-x-auto py-4 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-amber-900 text-white shadow-md' 
                    : 'bg-transparent text-gray-500 hover:text-amber-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu List */}
      <section className="py-20 bg-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {filteredItems.map((item) => (
              <div key={item.id} className="group bg-white p-4 rounded-2xl shadow-sm border border-amber-100/50 flex items-center gap-6 hover:shadow-lg hover:border-amber-900/10 transition-all">
                {/* Item Image */}
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden shrink-0 shadow-inner">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Item Details */}
                <div className="flex-grow space-y-2">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <h3 className="text-xl font-bold serif text-cafe-brown group-hover:text-amber-800 transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-lg font-bold text-amber-900 serif whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm font-light leading-snug line-clamp-2">
                    {item.description}
                  </p>
                  <span className="inline-block text-[10px] uppercase tracking-[0.2em] font-bold text-cafe-green bg-green-50 px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-400 font-serif italic">No items found in this category.</p>
            </div>
          )}

          <div className="mt-24 p-12 bg-white rounded-3xl text-center space-y-6 shadow-sm border border-amber-100">
             <h3 className="text-3xl font-bold serif text-cafe-brown">Dietary Requirements?</h3>
             <p className="text-gray-600 max-w-xl mx-auto">
               Our staff is trained to handle allergies and specific dietary needs. Please let us know if you require vegan options or have gluten sensitivities.
             </p>
             <button className="px-8 py-3 bg-cafe-green text-white rounded-full font-bold hover:bg-emerald-900 transition-colors">
               Ask our Barista
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Menu;
