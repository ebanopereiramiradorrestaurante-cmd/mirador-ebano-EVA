import React, { useState } from 'react';
import { Star, ChevronRight, Utensils, Sparkles, Smartphone } from 'lucide-react';

interface WelcomeModalProps {
  onStart: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ onStart }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Bienvenido a Mirador Ébano",
      subtitle: "Tu experiencia gastronómica digital empieza aquí.",
      icon: <Star size={48} className="text-gold-500" />,
      content: "Hemos diseñado una carta interactiva para que explores nuestros sabores antes de llegar a la mesa."
    },
    {
      title: "Carta Interactiva",
      subtitle: "Come con los ojos.",
      icon: <Utensils size={48} className="text-gold-500" />,
      content: "Navega por nuestras categorías, descubre la presentación de nuestros platos y las recomendaciones del chef."
    },
    {
      title: "EVA - Tu Planner IA",
      subtitle: "Personaliza tu menú.",
      icon: <Sparkles size={48} className="text-gold-500" />,
      content: "Al tocar el botón (+) en cualquier plato, EVA te sugerirá maridajes, bebidas y acompañantes para crear el combo perfecto."
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onStart();
    }
  };

  const currentStep = steps[step];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-night-900/95 backdrop-blur-md px-4">
      <div className="bg-night-800 border border-gold-500/30 rounded-2xl max-w-md w-full overflow-hidden shadow-2xl animate-[fadeIn_0.5s_ease-out]">
        
        {/* Progress Bar */}
        <div className="flex w-full h-1 bg-gray-800">
          <div 
            className="h-full bg-gold-500 transition-all duration-500" 
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          />
        </div>

        <div className="p-8 text-center flex flex-col items-center min-h-[400px]">
          <div className="flex-1 flex flex-col items-center justify-center space-y-6">
            <div className="w-20 h-20 bg-night-900 rounded-full flex items-center justify-center border border-gold-500/20 shadow-lg shadow-gold-500/10 mb-4 animate-[bounce_2s_infinite]">
              {currentStep.icon}
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-serif font-bold text-white tracking-wide">
                {currentStep.title}
              </h2>
              <p className="text-gold-400 font-bold text-sm uppercase tracking-widest">
                {currentStep.subtitle}
              </p>
            </div>
            
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {currentStep.content}
            </p>
          </div>

          <div className="w-full pt-8">
            <button 
              onClick={handleNext}
              className="w-full bg-gold-500 hover:bg-gold-400 text-night-900 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-gold-500/20"
            >
              <span className="tracking-widest uppercase text-sm">
                {step === steps.length - 1 ? "Empezar Experiencia" : "Siguiente"}
              </span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Dots */}
        <div className="pb-6 flex justify-center gap-2">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === step ? 'bg-gold-500 w-6' : 'bg-gray-700'}`} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};