import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, X, User, Bot, Wine, CalendarHeart, Briefcase, MessageCircle, FileText, Flame, Fish, Leaf, PartyPopper } from 'lucide-react';
import { generateConciergeResponse } from '../services/geminiService';
import { ChatMessage, PlannerContext } from '../types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ConciergeProps {
  initialMessage?: string;
  isOpen: boolean;
  onClose: () => void;
  context: PlannerContext;
}

export const Concierge: React.FC<ConciergeProps> = ({ initialMessage, isOpen, onClose, context }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Updated Phone number for Mirador Ébano
  const WHATSAPP_NUMBER = "573104827580"; 

  // REINICIO Y DISPARO AUTOMÁTICO
  // Este efecto se ejecuta cada vez que se abre el modal o cambia el plato seleccionado.
  useEffect(() => {
    if (isOpen) {
        // 1. Limpiar estado anterior inmediatamente
        setIsLoading(false);
        
        // 2. Definir el saludo inicial de EVA según el contexto
        let greeting = '';
        if (context === 'dish') {
             // Saludo proactivo de ventas
             greeting = '¡Excelente elección! 🍽️ Soy EVA. \n\nPara que tu experiencia sea perfecta, me gustaría sugerirte la bebida ideal. ¿Prefieres algo refrescante como una limonada o algo más fuerte como un vino o cerveza?';
        } else {
             greeting = '¡Hola! Soy EVA, tu planner de eventos en Mirador Ébano. 🎉\n\nEstoy aquí para ayudarte a organizar desde una cena romántica hasta un cumpleaños inolvidable.\n\n**¿Qué tipo de ocasión especial deseas planear hoy?**';
        }
        
        const initialSystemMsg: ChatMessage = { role: 'model', text: greeting, timestamp: new Date() };
        
        // 3. Establecer el mensaje inicial
        setMessages([initialSystemMsg]);

        // 4. Si hay un mensaje inicial (Ej: Se seleccionó un plato), enviarlo automáticamente a la IA
        if (initialMessage) {
            triggerAutomatedResponse(initialMessage, [initialSystemMsg]);
        }
    }
  }, [isOpen, initialMessage, context]);

  const triggerAutomatedResponse = async (text: string, history: ChatMessage[]) => {
      setIsLoading(true);
      
      // Añadimos visualmente el mensaje del usuario (aunque se envió automático)
      // Usamos un texto más corto para la UI si es muy largo, o el mismo texto.
      // En este caso, usamos el texto completo pero la IA responderá sobre él.
      setMessages(prev => [...prev, { role: 'user', text: text, timestamp: new Date() }]);

      try {
          const aiResponseText = await generateConciergeResponse(text, history);
          setMessages(prev => [...prev, { role: 'model', text: aiResponseText, timestamp: new Date() }]);
      } catch (error) {
          console.error("Error fetching auto response", error);
          setMessages(prev => [...prev, { role: 'model', text: "Lo siento, tuve un pequeño problema analizando este plato. ¿Me lo puedes repetir?", timestamp: new Date() }]);
      } finally {
          setIsLoading(false);
      }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]); // Scroll on new messages or loading state change

  const handleSend = async (text: string = input) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: text, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const aiResponseText = await generateConciergeResponse(text, messages);
    
    const aiMsg: ChatMessage = { role: 'model', text: aiResponseText, timestamp: new Date() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  const generateWhatsAppLink = () => {
    const reversedMessages = messages.slice().reverse();
    const summaryMessage = reversedMessages.find(m => 
        m.role === 'model' && (m.text.includes("RESUMEN DE RESERVA") || m.text.includes("RESUMEN DEL PLAN"))
    );

    const messageToUse = summaryMessage?.text || reversedMessages.find(m => m.role === 'model')?.text || "";
    
    // Clean up MD for WhatsApp
    let cleanText = messageToUse
        .replace(/\*\*/g, '*') // Bold
        .replace(/#{1,6}\s/g, '') // Headers
        .replace(/\|/g, ''); // Table pipes
    
    const intro = "Hola Mirador Ébano, he planificado mi evento con EVA. Aquí está el resumen:";
    
    const finalMessage = `${intro}\n\n${cleanText}\n\nQuedo atento a su confirmación.`;
    
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(finalMessage)}`;
  };

  const suggestions = context === 'dish' ? [
    { icon: <Wine size={16} />, text: "🍷 ¿Qué vino recomiendas?" },
    { icon: <Briefcase size={16} />, text: "🍰 ¿Qué postre le va bien?" },
  ] : [
    { icon: <CalendarHeart size={16} />, text: "💑 Cena Romántica" },
    { icon: <PartyPopper size={16} />, text: "🎂 Cumpleaños" },
    { icon: <Briefcase size={16} />, text: "🤝 Evento Corporativo" },
  ];

  if (!isOpen) return null;

  // LÓGICA BLINDADA: Si el contexto es 'dish', NO MOSTRAR BOTÓN DE WHATSAPP.
  // Solo se muestra en 'event' o 'general' Y cuando hay suficiente conversación.
  const showWhatsAppButton = context !== 'dish' && (context === 'event' || context === 'general') && messages.length > 2 && !isLoading;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-night-800 w-full max-w-3xl h-[90vh] rounded-2xl shadow-2xl border border-gold-600/30 flex flex-col overflow-hidden relative animate-[fadeIn_0.3s_ease-out]">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-night-900 to-night-800 p-6 border-b border-gray-700 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center shadow-lg shadow-gold-500/20">
              <Sparkles className="text-night-900" size={24} />
            </div>
            <div>
              <h3 className="font-serif text-xl text-white font-bold tracking-wide">EVA</h3>
              <p className="text-xs text-gold-400/90 uppercase tracking-widest">
                {context === 'event' ? 'Planner de Eventos' : 'Sommelier Digital'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors bg-white/5 p-2 rounded-full hover:bg-white/10">
            <X size={24} />
          </button>
        </div>

        {/* Chat Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-night-800 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[95%] md:max-w-[85%] rounded-2xl p-5 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-gold-600 text-white rounded-tr-none' 
                  : 'bg-gray-800 border border-gray-700 text-gray-100 rounded-tl-none'
              }`}>
                <div className="flex items-center gap-2 mb-2 opacity-60 text-[10px] uppercase tracking-widest font-bold">
                    {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                    {msg.role === 'user' ? 'Tú' : 'EVA'}
                </div>
                
                <div className="text-sm md:text-base leading-relaxed overflow-x-auto">
                    <ReactMarkdown 
                        remarkPlugins={[remarkGfm]}
                        components={{
                            table: ({node, ...props}) => (
                                <table className="w-full text-left border-collapse my-4 text-xs md:text-sm bg-night-900/50 rounded-lg overflow-hidden" {...props} />
                            ),
                            thead: ({node, ...props}) => (
                                <thead className="bg-gold-500/10 text-gold-400" {...props} />
                            ),
                            th: ({node, ...props}) => (
                                <th className="border-b border-gray-600 p-3 font-bold uppercase tracking-wider" {...props} />
                            ),
                            td: ({node, ...props}) => (
                                <td className="border-b border-gray-700/50 p-3" {...props} />
                            ),
                            strong: ({node, ...props}) => (
                                <strong className="text-gold-400 font-bold" {...props} />
                            ),
                            p: ({node, ...props}) => (
                                <p className="mb-2 last:mb-0 whitespace-pre-line" {...props} />
                            ),
                            ul: ({node, ...props}) => (
                                <ul className="list-disc list-inside mb-2 space-y-1" {...props} />
                            ),
                            li: ({node, ...props}) => (
                                <li className="text-gray-200" {...props} />
                            )
                        }}
                    >
                        {msg.text}
                    </ReactMarkdown>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 border border-gray-700 rounded-2xl rounded-tl-none p-5">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-night-900 border-t border-gray-800">
            
            {/* LOGIC: WhatsApp Button ONLY for Events Context */}
            {showWhatsAppButton && (
               <div className="mb-4 flex justify-center fade-in">
                  <a 
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-full font-bold shadow-lg transition-transform hover:scale-105"
                  >
                    <MessageCircle size={20} />
                    Confirmar Plan con Asesor Humano
                  </a>
               </div>
            )}

            {/* Suggestions for current context */}
            {messages.length < 3 && !isLoading && (
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                    {suggestions.map((s, i) => (
                        <button 
                            key={i}
                            onClick={() => handleSend(s.text)}
                            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 hover:border-gold-500 border border-gray-700 text-xs px-4 py-2 rounded-full text-gray-300 transition-all duration-300 group"
                        >
                            <span className="group-hover:text-gold-400 transition-colors">{s.icon}</span>
                            {s.text}
                        </button>
                    ))}
                </div>
            )}
            
          <div className="flex gap-3 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={context === 'dish' ? "Ej: ¿Qué bebida me recomiendas?" : "Escribe detalles de tu evento..."}
              className="flex-1 bg-gray-800 text-white placeholder-gray-500 border border-gray-700 rounded-xl px-5 py-4 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all shadow-inner"
            />
            <button 
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="bg-gold-500 hover:bg-gold-600 disabled:opacity-50 disabled:cursor-not-allowed text-night-900 rounded-xl px-6 transition-colors shadow-lg shadow-gold-500/20"
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};