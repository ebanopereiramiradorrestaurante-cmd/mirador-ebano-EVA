import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Concierge } from './components/Concierge';
import { InteractiveMenu } from './components/InteractiveMenu';
import { WelcomeModal } from './components/WelcomeModal';
import { Sparkles, Phone, Instagram, Globe, Cpu, ChevronDown, Trees, Share2, MapPin, MessageCircle, Camera } from 'lucide-react';
import { AppSection, MenuItem, PlannerContext } from './types';

function App() {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HOME);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [plannerInitMsg, setPlannerInitMsg] = useState<string | undefined>(undefined);
  const [plannerContext, setPlannerContext] = useState<PlannerContext>('general');
  const [showWelcome, setShowWelcome] = useState(true);

  const WHATSAPP_NUMBER = "573104827580";

  // Allow closing the welcome modal
  const handleStartApp = () => {
    setShowWelcome(false);
  };

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPlanner = (initialContext?: string, contextType: PlannerContext = 'general') => {
    setPlannerInitMsg(initialContext);
    setPlannerContext(contextType);
    setIsPlannerOpen(true);
  };

  const handleItemSelection = (item: MenuItem) => {
    // PROMPT DE VENTA AGRESIVA (PERO AMABLE)
    // Forzamos el contexto 'dish' para que NO salga el botón de WhatsApp
    const prompt = `He seleccionado "${item.name}" (${item.category}). Actúa como un mesero experto: 
    1. Confirma que es una gran elección.
    2. Hazme una pregunta breve para recomendarme la bebida perfecta.
    3. Menciona que tienes postres deliciosos para el final.`;
    
    openPlanner(prompt, 'dish');
  };

  const scrollToMenu = () => {
    const menuElement = document.getElementById('menu-section');
    menuElement?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Mirador Ébano - Carta Digital',
      text: 'Descubre la gastronomía de altura en Mirador Ébano. Mira nuestra carta interactiva.',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Enlace copiado al portapapeles!');
      }
    } catch (err) {
      console.error('Error al compartir:', err);
    }
  };

  return (
    <div className="min-h-screen bg-night-900 text-gray-100 flex flex-col font-sans">
      
      {/* Onboarding Modal */}
      {showWelcome && <WelcomeModal onStart={handleStartApp} />}

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-night-900/90 backdrop-blur-md border-b border-white/5 transition-all duration-300 shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div 
              className="flex-shrink-0 cursor-pointer flex items-center gap-3 group"
              onClick={() => handleNavigate(AppSection.HOME)}
            >
              {/* Nuevo Logo Árbol Ébano */}
              <div className="w-10 h-10 rounded bg-gold-500 flex items-center justify-center text-night-900 shadow-gold-glow group-hover:scale-110 transition-transform duration-300">
                 <Trees size={24} strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg text-white tracking-widest leading-none group-hover:text-gold-400 transition-colors">MIRADOR ÉBANO</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
                {/* Botón Compartir */}
                <button 
                  onClick={handleShare}
                  className="p-2 rounded-full text-gray-400 hover:text-gold-400 hover:bg-white/5 transition-colors"
                  aria-label="Compartir Carta"
                >
                  <Share2 size={20} />
                </button>

                <button 
                  onClick={() => openPlanner("Quiero planear un evento completo.", 'event')}
                  className="flex items-center gap-2 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-night-900 px-5 py-2 rounded-full text-xs font-bold tracking-wider transition-all shadow-lg shadow-gold-500/20 transform hover:scale-105 active:scale-95"
                >
                  <Sparkles size={14} />
                  <span className="hidden sm:inline">PLANNER IA</span>
                  <span className="sm:hidden">EVA</span>
                </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-0 pb-16"> 
        {/* Added pb-16 to ensure content isn't hidden behind the fixed footer banner */}
        
        {/* Visual Hero */}
        <div className="h-[80vh] relative">
            <Hero onPlanEvent={scrollToMenu} />
            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer z-20 hover:text-gold-400 transition-colors" onClick={scrollToMenu}>
                <ChevronDown className="text-gold-400" size={32} />
            </div>
        </div>

        {/* INTERACTIVE MENU SECTION */}
        <div id="menu-section" className="relative z-10 -mt-20">
            <InteractiveMenu onItemSelect={handleItemSelection} />
        </div>

      </main>

      {/* Persistent Instagram Banner (Bottom Fixed) */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-night-950/80 backdrop-blur-md border-t border-gold-500/20 py-3 px-4 flex justify-center items-center shadow-2xl">
        <a 
            href="https://www.instagram.com/miradorebanopereira" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 text-sm group"
        >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600 p-[2px] animate-pulse">
                <div className="w-full h-full bg-night-900 rounded-full flex items-center justify-center">
                    <Camera size={14} className="text-white" />
                </div>
            </div>
            <span className="text-gray-300 group-hover:text-white transition-colors font-medium tracking-wide">
                ¡Etiquétanos en tus fotos! <strong className="text-gold-400">@miradorebanopereira</strong>
            </span>
        </a>
      </div>

      {/* Footer */}
      <footer className="bg-night-950 border-t border-gray-900 text-gray-500 py-12 px-4 relative z-20 mb-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-2 mb-4 text-white">
               <div className="w-6 h-6 rounded bg-gold-500 flex items-center justify-center text-night-900 shadow-sm">
                  <Trees size={14} strokeWidth={2.5} />
               </div>
               <span className="font-serif font-bold tracking-widest">MIRADOR ÉBANO</span>
            </div>
            <p className="mb-4 text-gray-400">Pescado, parrilla y la mejor vista de Pereira. <br/>Una experiencia para todos los sentidos.</p>
            
            {/* MEJORA: Botones de contacto y web más grandes */}
            <div className="flex gap-4 mt-6">
                <a 
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-4 py-2 rounded-full transition-all hover:scale-105 shadow-lg"
                >
                    <MessageCircle size={18} />
                    <span className="font-bold text-xs">WhatsApp</span>
                </a>
                 <a 
                    href="https://www.miradorebanopereira.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="flex items-center gap-2 bg-gray-800 hover:bg-gold-500 hover:text-night-900 text-white px-4 py-2 rounded-full transition-all hover:scale-105 shadow-lg border border-gray-700"
                >
                    <Globe size={18} />
                    <span className="font-bold text-xs">Eventos & Web</span>
                </a>
            </div>

            <div className="flex gap-4 mt-4 ml-1">
                <a href="https://www.instagram.com/miradorebanopereira" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-500 transition-colors">
                    <Instagram size={20} />
                </a>
                <a 
                  href="https://maps.app.goo.gl/cqoKHoWgr3YYNEGx9" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-gray-400 hover:text-blue-500 transition-colors"
                >
                    <MapPin size={20} />
                </a>
            </div>
          </div>
          
          <div className="md:col-span-2 flex flex-col md:flex-row justify-between gap-8">
              <div>
                <h4 className="text-gold-500 font-bold uppercase tracking-wider mb-4 text-xs">Ubicación & Reservas</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-2">
                    <MapPin size={16} className="text-gold-500 flex-shrink-0" />
                    <span className="text-gray-300 hover:text-white transition-colors cursor-pointer">Pereira, Risaralda - Colombia</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone size={16} className="text-gold-500 flex-shrink-0" /> 
                    <a href={`tel:${WHATSAPP_NUMBER}`} className="text-gray-300 hover:text-white transition-colors">+57 310 482 7580</a>
                  </li>
                </ul>
              </div>
              
              <div className="text-right flex flex-col justify-end">
                  <a 
                    href="https://www.instagram.com/agenciagenio.ia/" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="group inline-flex items-center justify-end gap-2 hover:text-gold-400 transition-colors duration-300 opacity-80 hover:opacity-100"
                  >
                    <div className="text-right">
                        <p className="text-[10px] uppercase tracking-widest opacity-60">Ingeniería & Desarrollo</p>
                        <p className="text-xs font-bold text-gray-400 group-hover:text-gold-400 transition-colors">@agenciagenio.ia</p>
                    </div>
                    <Cpu size={18} className="text-gold-500/50 group-hover:text-gold-500" />
                  </a>
              </div>
          </div>
        </div>
      </footer>

      {/* Global Planner Component */}
      <Concierge 
        isOpen={isPlannerOpen} 
        onClose={() => setIsPlannerOpen(false)}
        initialMessage={plannerInitMsg}
        context={plannerContext}
      />
    </div>
  );
}

export default App;