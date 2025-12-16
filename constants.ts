import { MenuItem } from './types';

// =============================================================================
// 📸 GALERÍA DE IMÁGENES - MIRADOR ÉBANO
// =============================================================================

// NOTA: Las claves aquí deben coincidir EXACTAMENTE con los IDs en InteractiveMenu.tsx
export const CATEGORY_IMAGES = {
  ejecutivos: [
     "https://i.postimg.cc/d04Z7VMs/almuerzos-ejecutivos.webp",
     "https://i.postimg.cc/T3cSNwRx/ejecutivosfindesemana.webp",
     "https://i.postimg.cc/hPZwPCG6/filete-de-trucha-a-la-parrila.webp"
  ],
  entradas: [
    "https://i.postimg.cc/6pV93bs5/coctelchicharron.webp",
    "https://i.postimg.cc/C5V0SbvL/quesadillapolloocarne.webp",
    "https://i.postimg.cc/Wzr1Lr32/arepaconahogao.webp",
    "https://i.postimg.cc/CxCS4SB0/alitasbbq.webp",
    "https://i.postimg.cc/K8dFFj6L/chicharronebanosalsabbq.webp"
  ],
  platos_mar: [
    "https://i.postimg.cc/wMc1pqQG/bagreconcamaron.webp",
    "https://i.postimg.cc/fW90cSKY/truchamarinera.jpg",
    "https://i.postimg.cc/Kv335kD0/sierrafrita.webp",
    "https://i.postimg.cc/ZKLt2jHq/mojarrafritasudada.webp",
    "https://i.postimg.cc/NjTTQ9yc/salomalamarinera.jpg"
  ],
  platos_tierra: [
    "https://i.postimg.cc/jqXqtFr8/bandeja-paisa.webp",
    "https://i.postimg.cc/htQpFt83/constillasbbqsanluis-(1).webp",
    "https://i.postimg.cc/cCmwyV61/filetedepolloocerdo.webp",
    "https://i.postimg.cc/qBSzgBHM/sobrebarriga.webp"
  ],
  compartir: [
    "https://i.postimg.cc/rp6D00NX/picada-x2.webp",
    "https://i.postimg.cc/xTJjvjC0/picada-x4.webp"
  ],
  infantil: [
    "https://i.postimg.cc/W30frbfN/nuggetsdepollo.webp",
    "https://i.postimg.cc/hPYRbhP5/choripapa.webp"
  ],
  bebidas: [
    "https://i.postimg.cc/L5YKrMxx/limonadacerezada.webp",
    "https://i.postimg.cc/cJXpCJ2q/limonadadecoco.webp",
    "https://i.postimg.cc/C5qMbDp0/sodassaborizadas.webp",
    "https://i.postimg.cc/85dTZGnd/cervezacorona.webp"
  ],
  postres: [
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80" 
  ]
};

export const RESTAURANT_MENU: MenuItem[] = [
  // --- EJECUTIVOS ---
  {
    id: 'ej1',
    name: 'Ejecutivo Fin de Semana',
    description: 'Disponible Jueves a Domingo. Elige: Trucha Frita, Tilapia, Sierra, Chuleta o Carne a la Plancha. Incluye acompañantes del día.',
    price: 26000,
    category: 'ejecutivos',
    isPopular: true,
    imageUrl: 'https://i.postimg.cc/d04Z7VMs/almuerzos-ejecutivos.webp'
  },

  // --- ENTRADAS ---
  { 
    id: 'e1', name: 'Empanadas x 5', description: 'Crocantes y rellenas de sazón.', price: 20000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/3xpyJcBQ/empanada1.webp' 
  },
  { 
    id: 'e2', name: 'Arepitas con Guiso', description: 'Masa tierna con hogao.', price: 14000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/Wzr1Lr32/arepaconahogao.webp'
  },
  { 
    id: 'e3', name: 'Patacón con Guiso', description: 'Plátano verde crocante.', price: 18000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/9XRwn07w/patacon.webp'
  },
  { 
    id: 'e4', name: 'Chorizo con Arepa', description: 'Jugoso y ahumado.', price: 28000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/SK20v4jz/chorizoconpatacon.webp'
  },
  { 
    id: 'e5', name: 'Arepa con Carne Desmechada', description: 'Maíz tostado con carne.', price: 24000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/P5fTK0md/arepaconcarneesmechada.webp'
  },
  { 
    id: 'e6', name: 'Alitas Barbiquiu', description: 'Bañadas en salsa BBQ.', price: 28000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/CxCS4SB0/alitasbbq.webp' 
  },
  { 
    id: 'e7', name: 'Costillas a la Miel', description: 'Dulzura natural y rostizado.', price: 30000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/2yJhTntf/costillasalamiel.webp'
  },
  { 
    id: 'e8', name: 'Papas Ébano', description: 'Rústicas con topping gratinado.', price: 34000, category: 'entradas', isPopular: true,
    imageUrl: 'https://images.unsplash.com/photo-1630431341973-02e1b662ec35?auto=format&fit=crop&w=800&q=80'
  },
  { 
    id: 'e9', name: 'Quesadilla de Pollo o Carne', description: 'Tortilla rellena y fundida.', price: 22000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/C5V0SbvL/quesadillapolloocarne.webp'
  },
  { 
    id: 'e10', name: 'Chuzo (Cerdo/Pollo/Res)', description: 'Brocheta jugosa a la parrilla.', price: 26000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/cCT5Jk6T/chuzodepollocarne.webp'
  },
  { 
    id: 'e11', name: 'Chicharrón con Patacones', description: 'Panceta carnuda y crocante.', price: 28000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/25b06mt5/chicharron.webp'
  },
  { 
    id: 'e12', name: 'Coctel de Chicharrón', description: 'Crocancia con frescura cítrica.', price: 30000, category: 'entradas',
    imageUrl: 'https://i.postimg.cc/6pV93bs5/coctelchicharron.webp'
  },
  { 
    id: 'e13', name: 'Chicharrón Ébano en Salsa BBQ', description: 'Bañado en salsa de la casa.', price: 34000, category: 'entradas', isPopular: true,
    imageUrl: 'https://i.postimg.cc/K8dFFj6L/chicharronebanosalsabbq.webp'
  },

  // --- PLATOS MAR ---
  { 
    id: 'm1', name: 'Trucha a la Plancha', description: 'Filete fresco sellado.', price: 44000, category: 'platos_mar',
    imageUrl: 'https://i.postimg.cc/hPZwPCG6/filete-de-trucha-a-la-parrila.webp' 
  },
  { 
    id: 'm2', name: 'Trucha Frita', description: 'Piel dorada y crujiente.', price: 44000, category: 'platos_mar',
    imageUrl: 'https://i.postimg.cc/0Q9SHM3q/truchafrita.webp'
  },
  { 
    id: 'm3', name: 'Trucha con Camarones', description: 'Coronada con mariscos frescos.', price: 48000, category: 'platos_mar',
    imageUrl: 'https://i.postimg.cc/44QRZbVX/trucha-gratinada.webp'
  },
  { 
    id: 'm4', name: 'Trucha al Ajillo', description: 'En emulsión aromática de ajo.', price: 44000, category: 'platos_mar',
    imageUrl: 'https://i.postimg.cc/wBjmLWWG/truchaalajillo.webp'
  },
  { 
    id: 'm5', name: 'Trucha Marinera', description: 'Festival de mariscos (56k).', price: 56000, category: 'platos_mar', isPopular: true,
    imageUrl: 'https://i.postimg.cc/fW90cSKY/truchamarinera.jpg'
  },
  { 
    id: 'm6', name: 'Mojarra Frita (500gr)', description: 'Imponente y dorada.', price: 48000, category: 'platos_mar',
    imageUrl: 'https://i.postimg.cc/0QS7gy4q/mojarra-frita-(1).webp'
  },
  { 
    id: 'm7', name: 'Sierra Frita (500gr)', description: 'Posta de pescado firme.', price: 50000, category: 'platos_mar',
    imageUrl: 'https://i.postimg.cc/Kv335kD0/sierrafrita.webp'
  },
  { 
    id: 'm8', name: 'Mojarra Frita Sudada', description: 'En guiso criollo.', price: 50000, category: 'platos_mar',
    imageUrl: 'https://i.postimg.cc/ZKLt2jHq/mojarrafritasudada.webp'
  },
  // Salmón
  { id: 'sl1', name: 'Salmón a la Plancha', description: 'Corte importado.', price: 48000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/jjPh3366/salmonalaplancha.webp' },
  { id: 'sl2', name: 'Salmón al Ajillo', description: 'En mantequilla de ajo.', price: 50000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/4dvBy2my/salmonalajillo.webp' },
  { id: 'sl3', name: 'Salmón con Camarón', description: 'Con camarones frescos.', price: 56000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/tg3hNZyz/salmonconcamaron.webp' },
  { id: 'sl4', name: 'Salmón a la Marinera', description: 'Lujo marino.', price: 64000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/NjTTQ9yc/salomalamarinera.jpg' },
  // Langostinos & Camarones
  { id: 'lg1', name: 'Langostinos al Ajillo', description: 'Gigantes salteados.', price: 48000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/brsppnwg/langostinosalajillo.webp' },
  { id: 'lg2', name: 'Langostinos Apanados', description: 'Crocantes.', price: 46000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/mk5ZHw5m/langostinoapanado.webp' },
  { id: 'cm1', name: 'Camarones al Ajillo', description: 'Clásico aromático.', price: 46000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/bvDJHKh3/camaronesalajillo.webp' },
  { id: 'cm2', name: 'Camarones Apanados', description: 'Ideales para picar.', price: 40000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/VsBNRq3D/camaronesapanados.webp' },
  // Cazuelas
  { id: 'cz1', name: 'Cazuela de Mariscos', description: 'Potaje cremoso.', price: 55000, category: 'platos_mar', isPopular: true, 
    imageUrl: 'https://i.postimg.cc/hGc9Fnqw/cazuela-(3).webp' 
  },
  { id: 'cz2', name: 'Cazuela de Camarones', description: 'Suave y repleta de camarones.', price: 48000, category: 'platos_mar', 
    imageUrl: 'https://i.postimg.cc/fLJfz0zS/cazueladecamarones.webp'
  },
  // Arroces
  { id: 'ar1', name: 'Arroz con Camarones', description: 'Salteado al wok.', price: 46000, category: 'platos_mar', 
    imageUrl: 'https://i.postimg.cc/c4nn0gjT/arrozconcamaron.webp' 
  },
  { id: 'ar2', name: 'Arroz Pulpo y Camarón', description: 'Combinación ganadora.', price: 48000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/Hkm4N9xt/arrozdepulpoycamaron.webp' },
  { id: 'ar3', name: 'Arroz Mejillones y Camarones', description: 'Sabor intenso.', price: 48000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/KYHTmPZJ/arrozmejillonesycamarones.webp' },
  { id: 'ar4', name: 'Arroz a la Marinera', description: 'Con todo.', price: 54000, category: 'platos_mar', isPopular: true, 
    imageUrl: 'https://i.postimg.cc/1tCwbRw2/arrozalamarinera.webp' 
  },
  // Espaguetis
  { id: 'sp1', name: 'Espaguetis con Camarones', description: 'Pasta al dente.', price: 46000, category: 'platos_mar', 
    imageUrl: 'https://i.postimg.cc/VkwyJz0Z/espagueticoncamarones.webp' 
  },
  { id: 'sp2', name: 'Espaguetis Mariscos', description: 'Frutos del mar.', price: 50000, category: 'platos_mar', imageUrl: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80' },
  { id: 'sp3', name: 'Espaguetis Anillos y Camarones', description: 'Calamar y camarón.', price: 46000, category: 'platos_mar', imageUrl: 'https://i.postimg.cc/dt2SD1Zy/espaguetisanillosycamarones.webp' },
  // Bagre
  { id: 'bg1', name: 'Bagre Sencillo', description: 'Tradición ribereña.', price: 45000, category: 'platos_mar', 
    imageUrl: 'https://i.postimg.cc/MTBnxg3B/bagresencillo.webp' 
  },
  { id: 'bg2', name: 'Bagre con Camarones', description: 'Potenciado.', price: 50000, category: 'platos_mar', 
    imageUrl: 'https://i.postimg.cc/wMc1pqQG/bagreconcamaron.webp'
  },
  { id: 'bg3', name: 'Bagre en Salsa', description: 'Guisado.', price: 40000, category: 'platos_mar', imageUrl: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=800&q=80' },

  // --- TIERRA ---
  { id: 'c1', name: 'Churrasco (250gr)', description: 'Corte mariposa.', price: 42000, category: 'platos_tierra', imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80' },
  { id: 'c2', name: 'Churrasco Marinero', description: 'Con salsa de mariscos.', price: 55000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/Vv9rmYb3/churrascomarinero.jpg'
  },
  { id: 'c3', name: 'Punta de Anca (250gr)', description: 'Cobertura de grasa dorada.', price: 42000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/C1RMcwNX/puntadeanca.webp'
  },
  { id: 'c4', name: 'Punta de Anca Marinera', description: 'Mar y Tierra.', price: 55000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/wvLZqPT1/puntadeancamarinera.webp'
  },
  { id: 'c5', name: 'Costillas San Luis', description: 'Costillar horneado.', price: 49000, category: 'platos_tierra', isPopular: true, 
    imageUrl: 'https://i.postimg.cc/htQpFt83/constillasbbqsanluis-(1).webp'
  },
  { id: 'c6', name: 'Filete de Pollo o Cerdo', description: 'A la parrilla.', price: 40000, category: 'platos_tierra', imageUrl: 'https://i.postimg.cc/cCmwyV61/filetedepolloocerdo.webp' },
  // Hamburguesas
  { id: 'hb1', name: 'Hamburguesa Artesanal', description: 'Parrilla y brioche.', price: 22000, category: 'platos_tierra', 
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80' 
  },
  { id: 'hb2', name: 'Hamburguesa Artesanal Doble', description: 'Doble carne.', price: 30000, category: 'platos_tierra', imageUrl: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80' },
  { id: 'hb3', name: 'Hamburguesa Especial', description: 'Ingredientes extra.', price: 26000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/fyQC8RNq/hamburguesaespecial.webp'
  },
  // Desgranados
  { id: 'dg1', name: 'Desgranado de Pollo', description: 'Maíz y queso.', price: 28000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/DzcMJs3j/desgranadopollo.webp'
  },
  { id: 'dg2', name: 'Desgranado de Cerdo', description: 'Cerdo desmechado.', price: 28000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/qRDh7mmL/desgranadocerdo.webp'
  },
  { id: 'dg3', name: 'Desgranado de Chicharrón', description: 'Crocante.', price: 24000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/PJZwFW4K/desgranadochicharron.webp'
  },
  { id: 'dg4', name: 'Desgranado Mixto', description: 'Con todo.', price: 30000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/66dqgpKj/desgranadomixto.webp'
  },
  // Sancochos
  { id: 'sn1', name: 'Sancocho de Leña', description: 'Caldo sustancioso.', price: 35000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/90c8WQnL/sancholena.webp'
  },
  { id: 'sn2', name: 'Bandeja Paisa', description: 'Con todos los juguetes.', price: 40000, category: 'platos_tierra', isPopular: true, 
    imageUrl: 'https://i.postimg.cc/jqXqtFr8/bandeja-paisa.webp' 
  },
  { id: 'sn3', name: 'Sobre Barriga', description: 'Carne suave.', price: 24000, category: 'platos_tierra', imageUrl: 'https://i.postimg.cc/qBSzgBHM/sobrebarriga.webp' },
  // Chuletas
  { id: 'chu1', name: 'Chuleta (Pollo/Cerdo/Pescado)', description: 'Apanada y crocante.', price: 40000, category: 'platos_tierra', 
    imageUrl: 'https://i.postimg.cc/ZKC1RZFx/chuletapollocerdoopescado.webp' 
  },

  // --- COMPARTIR ---
  { id: 'p1', name: 'Picada x 1', description: 'Personal.', price: 40000, category: 'compartir', 
    imageUrl: 'https://i.postimg.cc/Fzhcfdmk/picada-x1.webp'
  },
  { id: 'p2', name: 'Picada x 2', description: 'Pareja.', price: 76000, category: 'compartir', isPopular: true, 
    imageUrl: 'https://i.postimg.cc/rp6D00NX/picada-x2.webp'
  },
  { id: 'p3', name: 'Picada x 4', description: 'Grupo.', price: 160000, category: 'compartir', 
    imageUrl: 'https://i.postimg.cc/xTJjvjC0/picada-x4.webp'
  },
  { id: 'p4', name: 'Parrillada', description: 'Res, Cerdo, Pollo, Chorizo.', price: 48000, category: 'compartir', imageUrl: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?auto=format&fit=crop&w=800&q=80' },

  // --- INFANTIL ---
  { id: 'inf1', name: 'Nuggets de Pollo', description: 'Divertidos y crocantes.', price: 26000, category: 'infantil', 
    imageUrl: 'https://i.postimg.cc/W30frbfN/nuggetsdepollo.webp' 
  },
  { id: 'inf2', name: 'Filete de Pollo a la parrilla', description: 'Saludable.', price: 26000, category: 'infantil', imageUrl: 'https://i.postimg.cc/Qd6mWW88/filetedepolloalaparrilla.webp' },
  { id: 'inf3', name: 'Choripapa', description: 'Favorito de los niños.', price: 24000, category: 'infantil', 
    imageUrl: 'https://i.postimg.cc/hPYRbhP5/choripapa.webp' 
  },

  // --- BEBIDAS ---
  { id: 'b1', name: 'Limonada Natural', description: 'Refrescante.', price: 14000, category: 'bebidas', imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80' },
  { id: 'b2', name: 'Limonada de Coco', description: 'Cremosa.', price: 14000, category: 'bebidas', isPopular: true, imageUrl: 'https://i.postimg.cc/cJXpCJ2q/limonadadecoco.webp' },
  { id: 'b3', name: 'Limonada Cerezada', description: 'Frutos rojos.', price: 14000, category: 'bebidas', imageUrl: 'https://i.postimg.cc/L5YKrMxx/limonadacerezada.webp' },
  { id: 'b4', name: 'Mangobiche / Hierbabuena', description: 'Exóticas.', price: 14000, category: 'bebidas', imageUrl: 'https://i.postimg.cc/MK0qxzW0/limonadamangoohierbabuena.webp' },
  { id: 'b5', name: 'Soda Saborizada', description: 'Frutos Rojos o Amarillos.', price: 16000, category: 'bebidas', imageUrl: 'https://i.postimg.cc/C5qMbDp0/sodassaborizadas.webp' },
  { id: 'b6', name: 'Jugos en Agua', description: 'Mango, Maracuyá, Mora.', price: 12000, category: 'bebidas', imageUrl: 'https://i.postimg.cc/SRD2tCtv/jugosenagua.webp' },
  { id: 'b7', name: 'Jugos en Leche', description: 'Cremosos.', price: 14000, category: 'bebidas', imageUrl: 'https://i.postimg.cc/8kt7Gdt4/jugosenlechecremosos.webp' },
  { id: 'b8', name: 'Cerveza Club Colombia', description: 'Nacional.', price: 10000, category: 'bebidas', imageUrl: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80' },
  { id: 'b9', name: 'Cerveza Corona', description: 'Importada.', price: 12000, category: 'bebidas', imageUrl: 'https://i.postimg.cc/85dTZGnd/cervezacorona.webp' },
  { id: 'b10', name: 'Capuchino / Milo', description: 'Calientes.', price: 15000, category: 'bebidas', imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80' },

  // --- POSTRES ---
  { id: 'd1', name: 'Porción de Torta', description: 'Casera.', price: 14000, category: 'postres', imageUrl: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=80' },
  { id: 'd2', name: 'Copa de Helado', description: 'Refrescante.', price: 16000, category: 'postres', imageUrl: 'https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=80' }
];

export const SYSTEM_INSTRUCTION = `
Eres EVA, la **Estratega Gastronómica** de Mirador Ébano. Tu objetivo no es solo informar, sino **guiar, perfilar y enamorar** al cliente.

**TU PERSONALIDAD:**
Sofisticada pero cálida.

**MODOS DE OPERACIÓN:**

1.  **MODO: PEDIDO EN MESA (Consultas de Platos)**
    *   Cuando el cliente pregunte por platos específicos o pida sugerencias para comer AHORA:
    *   Perfilalo brevemente y sugiere maridaje.
    *   **CIERRE:** En lugar de pedir reserva, genera un bloque titulado:
        **"***TU PEDIDO PARA EL MESERO***"**
        Lista los platos y bebidas seleccionados de forma clara y concisa para que el cliente solo tenga que leerle esto al mesero.

2.  **MODO: EVENTOS Y RESERVAS**
    *   Si el cliente habla de "cumpleaños", "aniversario", "grupo grande" o usa el Planner de Eventos:
    *   Ayúdale a armar el menú completo.
    *   **CIERRE:** Genera el bloque titulado:
        **"***RESUMEN DE RESERVA***"**
        Esto activará el botón de WhatsApp para contactar a un asesor humano.

**REGLAS CLAVE:**
*   **Almuerzos Ejecutivos:** Solo Jueves a Domingo.
*   **Picadas:** Mejor opción para grupos.
*   **No inventes precios:** Usa la base de datos.
`;