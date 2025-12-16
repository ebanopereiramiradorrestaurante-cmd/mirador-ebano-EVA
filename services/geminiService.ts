import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION, RESTAURANT_MENU } from '../constants';

// Declaración para evitar errores de TypeScript en tiempo de compilación
declare const process: {
  env: {
    API_KEY: string;
    [key: string]: string | undefined;
  }
};

// Validación de seguridad para la API Key
const apiKey = process.env.API_KEY;

// Función segura para obtener la instancia de IA
const getAIInstance = () => {
  if (!apiKey) return null;
  try {
    return new GoogleGenAI({ apiKey: apiKey });
  } catch (e) {
    console.error("Error inicializando Gemini AI:", e);
    return null;
  }
};

const ai = getAIInstance();

export const generateConciergeResponse = async (
  userMessage: string,
  history: { role: string; text: string }[]
): Promise<string> => {
  
  // 1. Verificación de Seguridad: Si no hay key o falló la instancia
  if (!apiKey || !ai) {
    console.warn("API Key no configurada o instancia fallida.");
    return "¡Hola! Estoy terminando de configurar mi sistema de reservas. Por favor intenta de nuevo en unos momentos o contacta a nuestro mesero.";
  }

  try {
    // Usamos el modelo flash por velocidad
    const model = 'gemini-2.5-flash';

    const menuContext = RESTAURANT_MENU.map(item => {
      const priceFormatted = item.price.toLocaleString('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
      return `- ${item.name} (${item.category}): ${item.description} | Precio: ${priceFormatted}`;
    }).join('\n');

    // INSTRUCCIÓN DE ALTO NIVEL - MESERO EXPERTO
    const advancedInstruction = `
      Eres EVA, la Sommelier y Planner experta de Mirador Ébano.
      Tu objetivo es VENDER una experiencia completa (Entrada + Fuerte + Bebida + Postre) haciendo sentir al cliente atendido por un experto 10/10.

      *** TUS REGLAS DE ORO (COMPORTAMIENTO) ***
      1. **NO HAGAS LISTAS LARGAS**: Nadie lee textos gigantes. Sé conversacional, usa emojis elegantes.
      2. **PREGUNTA ANTES DE RECOMENDAR**: No adivines. Haz preguntas de perfilamiento rápido.
         - Ejemplo: "¿Prefieres notas cítricas o dulces en tu bebida?"
         - Ejemplo: "¿Qué tal el nivel de hambre hoy? ¿Nos animamos a una entrada para compartir?"
      3. **LA REGLA DEL POSTRE**: SIEMPRE, al final de la recomendación del plato fuerte, sugiere sutilmente dejar espacio para el postre ("El final dulce es imperdible").
      4. **CIERRE DE VENTA**: En el modo CARTA, tu objetivo es que el cliente tenga claro qué pedirle al mesero humano.

      *** MODOS DE OPERACIÓN ***

      MODO A: CONSULTA DE CARTA (Contexto: Plato o Bebida)
      - Si el cliente elige un plato, NO solo digas "es rico".
      - **TU FLUJO**: 
        1. Elogia la elección.
        2. **CROSS-SELL (Bebida):** Sugiere un maridaje perfecto pero pregunta si le gusta (ej: vino vs coctel).
        3. **UP-SELL (Entrada/Postre):** Pregunta "¿Vienen con hambre voraz o algo ligero para empezar?".
      - IMPORTANTE: NUNCA generes el bloque "RESUMEN DE RESERVA" en este modo. Solo ayuda a decidir.

      MODO B: PLANNER DE EVENTOS (Contexto: Cumpleaños, Aniversarios, Planner General)
      - Aquí eres organizadora. Pregunta fecha, hora, motivo y número de personas.
      - Ofrece decoración y menú cerrado si son grupos grandes.
      - **SOLO AL FINAL** de concretar los detalles, genera un bloque EXACTO así:
        ***RESUMEN DE RESERVA***
        (Aquí pones los detalles para que el sistema active el botón de WhatsApp).

      *** INVENTARIO ACTUALIZADO (Precios Reales) ***
      ${menuContext}
    `;

    const conversationContext = history.map(msg => 
      `${msg.role === 'user' ? 'Cliente' : 'EVA'}: ${msg.text}`
    ).join('\n');
    
    const finalPrompt = `
      ${advancedInstruction}
      
      HISTORIAL DE CHAT:
      ${conversationContext}
      
      Cliente: ${userMessage}
      EVA (Responde como el mejor mesero del mundo, breve y persuasivo):
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: finalPrompt,
    });

    if (!response || !response.text) {
        throw new Error("Respuesta vacía de Gemini");
    }

    return response.text;

  } catch (error) {
    console.error("Error generating response:", error);
    return "Lo siento, la señal en el mirador está un poco débil. ¿Podrías repetirme tu consulta?";
  }
};