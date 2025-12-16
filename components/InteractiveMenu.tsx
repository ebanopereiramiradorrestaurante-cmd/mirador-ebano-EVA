import React, { useState, useEffect, useRef } from 'react';
import { RESTAURANT_MENU, CATEGORY_IMAGES } from '../constants';
import { MenuItem, CategoryTheme } from '../types';
import { MenuCard } from './MenuCard';
import { Utensils, Fish, Flame, Users, Coffee, IceCream, Briefcase, Baby } from 'lucide-react';

interface InteractiveMenuProps {
  onItemSelect: (item: MenuItem) => void;
}

const CATEGORIES: CategoryTheme[] = [
  { id: 'ejecutivos', label: 'Ejecutivos (Jue-Dom)', color: 'emerald-500', gradient: 'from-emerald-900/80', icon: Briefcase },
  { id: 'entradas', label: 'Para Empezar', color: 'orange-500', gradient: 'from-orange-900/80', icon: Utensils },
  { id: 'platos_mar', label: 'Del Mar', color: 'cyan-500', gradient: 'from-cyan-900/80', icon: Fish },
  { id: 'platos_tierra', label: 'Fuego y Tierra', color: 'red-500', gradient: 'from-red-900/80', icon: Flame },
  { id: 'compartir', label: 'Para Compartir', color: 'yellow-500', gradient: 'from-yellow-900/80', icon: Users },
  { id: 'infantil', label: 'Menú Infantil', color: 'purple-500', gradient: 'from-purple-900/80', icon: Baby },
  { id: 'bebidas', label: 'Bar & Cafetería', color: 'teal-500', gradient: 'from-teal-900/80', icon: Coffee },
  { id: 'postres', label: 'Dulce Final', color: 'pink-500', gradient: 'from-pink-900/80', icon: IceCream },
];

export const InteractiveMenu: React.FC<InteractiveMenuProps> = ({ onItemSelect }) => {
  const [activeCategory, setActiveCategory] = useState<string>('ejecutivos');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
        setCurrentImageIndex(prev => {
            const images = CATEGORY_IMAGES[activeCategory as keyof typeof CATEGORY_IMAGES] || [];
            return images.length > 0 ? (prev + 1) % images.length : 0;
        });
    }, 5000);
    return () => clearInterval(interval);
  }, [activeCategory]);

  const handleCategoryChange = (catId: string) => {
    setActiveCategory(catId);
    setCurrentImageIndex(0);
  };

  const activeTheme = CATEGORIES.find(c => c.id === activeCategory)!;
  const currentImages = CATEGORY_IMAGES[activeCategory as keyof typeof CATEGORY_IMAGES] || [];
  const currentItems = RESTAURANT_MENU.filter(item => item.category === activeCategory);

  return (
    <div className="w-full bg-night-900 min-h-screen pb-20 relative">
      
      {/* 1. STICKY CATEGORY NAV (Instagram Style) */}
      <div className="sticky top-24 z-30 bg-night-900/95 backdrop-blur-md border-b border-gray-800 py-3 shadow-lg">
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-4 px-4 scrollbar-hide snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES.map((cat: CategoryTheme) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`snap-start flex flex-col items-center flex-shrink-0 transition-all duration-300 group ${isActive ? 'scale-105' : 'opacity-60 hover:opacity-100'}`}
              >
                <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 transition-colors ${isActive ? `bg-${cat.color} text-white shadow-lg shadow-${cat.color}/30` : 'bg-gray-800 text-gray-400 group-hover:bg-gray-700'}`}
                     style={{minWidth: '3.5rem'}}>
                  <Icon size={24} />
                </div>
                <span className={`text-[10px] uppercase font-bold tracking-wider ${isActive ? `text-${cat.color}` : 'text-gray-500'}`}>
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. DYNAMIC HERO / CAROUSEL PER CATEGORY */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden border-b border-gold-500/20">
        
        {/* Carousel Images with BLUR EFFECT */}
        {currentImages.map((img: string, idx: number) => (
           <div 
             key={idx}
             className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
             style={{ 
                 backgroundImage: `url("${img}")`, 
                 backgroundSize: 'cover', 
                 backgroundPosition: 'center',
                 // MEJORA: Filtro Blur para que el texto resalte
                 filter: 'brightness(0.4) blur(4px) saturate(1.2)', 
                 transform: 'scale(1.1)' // Prevent blurred edges
             }}
           />
        ))}
        
        {/* Background Gradient Overlay for Readability */}
        <div className={`absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/40 to-transparent z-10`} />
        
        {/* Fallback pattern if no images */}
        {currentImages.length === 0 && (
            <div className="absolute inset-0 opacity-20" style={{ 
                 backgroundImage: `url("https://www.transparenttextures.com/patterns/cubes.png")` 
             }} />
        )}

        {/* Carousel Content */}
        <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-6 fade-in mt-4">
           {/* Icon Background */}
           <div className={`mb-4 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-${activeTheme.color} shadow-[0_0_15px_rgba(0,0,0,0.5)]`}>
             <activeTheme.icon size={32} strokeWidth={1.5} />
           </div>

           <h2 className="text-4xl md:text-6xl font-serif text-white font-bold drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] mb-3 tracking-wide">
             {activeTheme.label}
           </h2>
           
           <div className="bg-black/40 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/10 shadow-lg max-w-lg">
             <p className="text-white text-sm md:text-lg font-medium tracking-wide drop-shadow-md leading-relaxed">
               {activeCategory === 'ejecutivos' && "Almuerzos completos. Disponible Jueves a Domingo."}
               {activeCategory === 'entradas' && "Sabores que despiertan los sentidos."}
               {activeCategory === 'platos_mar' && "La frescura del océano en la montaña."}
               {activeCategory === 'platos_tierra' && "Cortes premium, hamburguesas y fuego intenso."}
               {activeCategory === 'compartir' && "La felicidad solo es real cuando se comparte."}
               {activeCategory === 'infantil' && "Delicias para los pequeños exploradores."}
               {activeCategory === 'bebidas' && "El maridaje perfecto para tu momento."}
               {activeCategory === 'postres' && "El broche de oro para una velada inolvidable."}
             </p>
           </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-4 left-0 right-0 z-30 flex justify-center gap-2">
            {currentImages.map((_: string, idx: number) => (
                <div key={idx} className={`h-1 rounded-full transition-all duration-300 shadow-sm ${idx === currentImageIndex ? `w-8 bg-${activeTheme.color}` : 'w-2 bg-white/50'}`} />
            ))}
        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
            {currentItems.map((item: MenuItem) => (
                <MenuCard 
                    key={item.id} 
                    item={item} 
                    onAdd={onItemSelect} 
                    accentColor={activeTheme.color}
                />
            ))}
            {currentItems.length === 0 && (
                <div className="col-span-full text-center text-gray-500 py-10">
                    <p>Selecciona otra categoría para ver los platos.</p>
                </div>
            )}
        </div>
      </div>

    </div>
  );
};