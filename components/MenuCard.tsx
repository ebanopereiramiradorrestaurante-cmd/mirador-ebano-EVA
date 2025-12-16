import React, { useState } from 'react';
import { Plus, Star, ImageOff } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
  accentColor: string;
}

export const MenuCard: React.FC<MenuCardProps> = ({ item, onAdd, accentColor }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group bg-night-800 rounded-xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-all duration-300 flex flex-col h-full shadow-lg relative active:scale-[0.98] transform">
      
      {/* Popular Badge */}
      {item.isPopular && (
        <div className="absolute top-0 right-0 z-10">
          <div className={`bg-${accentColor} text-night-900 text-[10px] font-bold px-3 py-1 rounded-bl-lg shadow-md flex items-center gap-1`}>
            <Star size={10} fill="currentColor" /> FAVORITO
          </div>
        </div>
      )}

      {/* Image Area */}
      <div className="h-44 w-full overflow-hidden relative bg-night-900">
        {!imageError && item.imageUrl ? (
           <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            onError={() => setImageError(true)}
            loading="lazy"
           />
        ) : (
           <div className={`w-full h-full bg-gradient-to-br from-gray-800 to-night-900 flex flex-col items-center justify-center gap-2 p-4 text-center`}>
              <div className={`text-${accentColor} opacity-50`}>
                <ImageOff size={24} />
              </div>
              <span className="text-gray-600 text-[10px] font-serif uppercase tracking-widest">
                {item.category.replace('_', ' ')}
              </span>
           </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-night-800 via-transparent to-transparent opacity-60"></div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between relative bg-night-800">
        <div>
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-serif font-bold text-gray-50 leading-tight group-hover:text-gold-400 transition-colors drop-shadow-sm">
              {item.name}
            </h3>
          </div>
          {/* MEJORA: Texto más claro (gray-300) para mejor lectura sobre fondo oscuro */}
          <p className="text-gray-300 text-xs leading-relaxed line-clamp-3 mb-4 font-normal">
            {item.description}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-700/50">
          <span className="text-gold-400 font-bold text-lg tracking-wide">
            ${item.price.toLocaleString('es-CO')}
          </span>
          
          <button 
            onClick={() => onAdd(item)}
            className={`w-10 h-10 rounded-full bg-gray-700 hover:bg-${accentColor} hover:text-white flex items-center justify-center transition-all duration-300 shadow-lg group-active:scale-95`}
            aria-label="Agregar al plan"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
