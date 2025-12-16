import React from 'react';

export const Reservation: React.FC = () => {
  return (
    <div className="bg-white/5 py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto bg-night-800 rounded-lg shadow-2xl border border-gold-500/20 overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-1/2 p-8 md:p-12 space-y-6">
            <div>
                <h2 className="text-3xl font-serif text-white mb-2">Reserva tu Mesa</h2>
                <p className="text-gray-400 text-sm">Asegura la mejor vista de la ciudad.</p>
            </div>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs uppercase text-gold-500 font-bold">Fecha</label>
                        <input type="date" className="w-full bg-night-900 border border-gray-700 rounded p-2 text-white focus:border-gold-500 outline-none" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs uppercase text-gold-500 font-bold">Hora</label>
                        <select className="w-full bg-night-900 border border-gray-700 rounded p-2 text-white focus:border-gold-500 outline-none">
                            <option>19:00</option>
                            <option>20:00</option>
                            <option>21:00</option>
                            <option>22:00</option>
                        </select>
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs uppercase text-gold-500 font-bold">Personas</label>
                    <select className="w-full bg-night-900 border border-gray-700 rounded p-2 text-white focus:border-gold-500 outline-none">
                        <option>2 Personas</option>
                        <option>3 Personas</option>
                        <option>4 Personas</option>
                        <option>Mesa Grande (5+)</option>
                    </select>
                </div>
                <div className="space-y-1">
                    <label className="text-xs uppercase text-gold-500 font-bold">Nombre</label>
                    <input type="text" placeholder="Tu nombre completo" className="w-full bg-night-900 border border-gray-700 rounded p-2 text-white focus:border-gold-500 outline-none" />
                </div>
                 <div className="space-y-1">
                    <label className="text-xs uppercase text-gold-500 font-bold">Teléfono</label>
                    <input type="tel" placeholder="+12 345 6789" className="w-full bg-night-900 border border-gray-700 rounded p-2 text-white focus:border-gold-500 outline-none" />
                </div>
                <button className="w-full bg-gold-500 text-night-900 font-bold py-3 mt-4 hover:bg-gold-400 transition-colors uppercase tracking-widest text-sm">
                    Confirmar Reserva
                </button>
            </form>
        </div>
        
        {/* Decorative side */}
        <div className="hidden md:block md:w-1/2 relative">
            <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80")' }}
            >
                <div className="absolute inset-0 bg-gold-900/40 mix-blend-multiply"></div>
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                    <div className="bg-night-900/80 backdrop-blur-sm p-6 border border-gold-500/30">
                        <h3 className="text-gold-400 font-serif text-xl mb-2">Horario de Atención</h3>
                        <p className="text-white text-sm mb-1">Martes a Domingo</p>
                        <p className="text-gray-300 text-sm">18:00 - 01:00</p>
                        <div className="my-4 border-t border-gray-600 w-12 mx-auto"></div>
                        <p className="text-xs text-gray-400">Dress Code: Smart Casual</p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};