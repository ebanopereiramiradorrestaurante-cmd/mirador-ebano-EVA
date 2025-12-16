import React from 'react';
import { RESTAURANT_MENU } from '../constants';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onAskSommelier: (dish: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onAskSommelier }) => {
  const categories = ['entradas', 'platos', 'postres'];

  return (
    <div className="py-20 px-4 md:px-8 max-w-7xl mx-auto bg-night-900">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Nuestra Carta</h2>
        <div className="h-1 w-24 bg-gold-500 mx-auto"></div>
        <p className="mt-4 text-gray-400 italic">Ingredientes locales, inspiración global.</p>
      </div>

      <div className="space-y-16">
        {categories.map((category: string) => (
          <div key={category} className="fade-in">
            <h3 className="text-2xl font-serif text-gold-400 mb-8 capitalize border-b border-gray-800 pb-2">
              {category}
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {RESTAURANT_MENU.filter(item => item.category === category).map((item: MenuItem) => (
                <div key={item.id} className="group relative bg-night-800 rounded-lg overflow-hidden border border-gray-800 hover:border-gold-600/50 transition-all duration-300 flex flex-col md:flex-row">
                  <div className="w-full md:w-48 h-48 overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-gray-100 font-serif">{item.name}</h4>
                        <span className="text-gold-400 font-semibold">${item.price}</span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>
                    </div>
                    
                    <div className="flex justify-end">
                      <button 
                        onClick={() => onAskSommelier(item)}
                        className="text-xs uppercase tracking-widest text-gray-500 hover:text-gold-400 transition-colors flex items-center gap-1"
                      >
                        <span className="text-lg">🍷</span> Sugerir Maridaje con IA
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};