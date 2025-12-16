import React from 'react';
import { Star } from 'lucide-react';

interface HeroProps {
  onPlanEvent: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlanEvent }) => {
  return (
    <div className="relative h-full w-full overflow-hidden flex items-center justify-center">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-[pulse_20s_infinite]"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1544025162-d76690b67f61?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80")',
          filter: 'brightness(0.35)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-transparent to-transparent opacity-100" />

      {/* Content - Increased top padding (pt-40) to clear navbar */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-6 fade-in pt-40">
        <div className="inline-flex items-center justify-center space-x-3 text-gold-400 mb-2">
          <Star size={20} fill="currentColor" />
          <span className="uppercase tracking-[0.3em] text-xs font-bold">Gastronomía de Altura</span>
          <Star size={20} fill="currentColor" />
        </div>
        
        <h1 className="text-5xl md:text-8xl font-serif text-white font-bold leading-tight drop-shadow-2xl">
          Sabor <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 to-gold-600">Legendario</span>
        </h1>
        
        <p className="text-base md:text-xl text-gray-300 font-light max-w-lg mx-auto leading-relaxed">
          Descubre nuestra nueva carta digital. Pescados frescos, carnes al fuego y momentos para compartir.
        </p>
        
        <div className="pt-6">
          <button 
            onClick={onPlanEvent}
            className="group relative px-8 py-3 bg-transparent border border-gold-500 text-gold-400 font-bold tracking-widest hover:bg-gold-500 hover:text-night-900 transition-all duration-300 rounded-sm uppercase text-xs"
          >
            Ver El Menú
          </button>
        </div>
      </div>
    </div>
  );
};