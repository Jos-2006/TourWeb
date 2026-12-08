export type TourCategory =
  | 'Islas y Playas'
  | 'Naturaleza y Aves'
  | 'Historia y Cultura'
  | 'Nocturno'
  | 'Privado y Pesca';

export interface ItineraryStep {
  time: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface Tour {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: TourCategory;
  badge?: string;
  duration: string;
  schedule: string;
  departure: string;
  groupSize: string;
  difficulty: 'Suave' | 'Moderado';
  minAge: string;
  priceUsd: number;
  priceCrc: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  itinerary: ItineraryStep[];
  included: string[];
  excluded: string[];
  whatToBring: string[];
  bestSeason: string;
}

export const TOUR_CATEGORIES: ('Todos' | TourCategory)[] = [
  'Todos',
  'Islas y Playas',
  'Naturaleza y Aves',
  'Historia y Cultura',
  'Nocturno',
  'Privado y Pesca',
];

export const TOURS: Tour[] = [
  {
    id: 'tour-1',
    slug: 'isla-tortuga-golfo-de-nicoya',
    title: 'Isla Tortuga: Día Completo en el Paraíso',
    subtitle: 'Navegación por el Golfo, snorkeling en aguas turquesas y almuerzo típico frente al mar',
    category: 'Islas y Playas',
    badge: 'Más popular',
    duration: '8 horas',
    schedule: '7:30 a.m. – 3:30 p.m.',
    departure: 'Muelle de Costa de Pájaros',
    groupSize: 'Máx. 14 personas',
    difficulty: 'Suave',
    minAge: 'Todas las edades',
    priceUsd: 85,
    priceCrc: 44000,
    rating: 4.9,
    reviewCount: 142,
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
    ],
    shortDescription:
      'Zarpa desde Costa de Pájaros hacia las arenas blancas de Isla Tortuga con avistamiento de delfines, snorkeling guiado y almuerzo fresco.',
    fullDescription:
      'Disfruta de un día inolvidable navegando las aguas tranquilas del Golfo de Nicoya. Salimos temprano desde Costa de Pájaros para aprovechar la mañana en Isla Tortuga antes de la llegada de las multitudes, con paradas para snorkeling en arrecifes volcánicos y almuerzo preparado con ingredientes frescos de la zona.',
    highlights: [
      'Avistamiento frecuente de delfines nariz de botella y aves marinas en ruta',
      'Sesión guiada de snorkeling con equipo incluido',
      'Almuerzo típico costarricense (opción vegetariana o sin gluten disponible)',
      'Tiempo libre en playa de arena blanca con sillas y sombra incluidas',
    ],
    itinerary: [
      {
        time: '7:30 a.m.',
        title: 'Bienvenida en el muelle de Costa de Pájaros',
        description:
          'Recepción con café chorreado y fruta fresca de temporada, charla breve de seguridad y abordaje.',
        highlight: 'Café y fruta incluidos',
      },
      {
        time: '8:00 a.m.',
        title: 'Navegación escénica por el Golfo de Nicoya',
        description:
          'Recorrido entre islas del golfo buscando delfines, mantarrayas y pelícanos mientras el guía comparte historia local.',
      },
      {
        time: '9:30 a.m.',
        title: 'Snorkeling en arrecife cercano',
        description:
          'Parada en aguas claras para observar peces ángel, peces loro y estrellas de mar con chaleco y equipo completo.',
      },
      {
        time: '11:00 a.m.',
        title: 'Llegada a Isla Tortuga y tiempo de playa',
        description:
          'Descanso en zona con sombra y sillas, caminata opcional por senderos panorámicos o baño en aguas cristalinas.',
      },
      {
        time: '12:30 p.m.',
        title: 'Almuerzo frente al mar',
        description:
          'Casado o pescado a la plancha recién preparado, ensalada, arroz con coco, patacones y bebida natural.',
        highlight: 'Opciones vegetarianas disponibles',
      },
      {
        time: '3:30 p.m.',
        title: 'Regreso a Costa de Pájaros',
        description: 'Navegación tranquila de retorno disfrutando la brisa de la tarde.',
      },
    ],
    included: [
      'Transporte en lancha rápida techada con capitán certificado',
      'Guía bilingüe (español / inglés)',
      'Desayuno ligero, frutas, agua y bebidas naturales',
      'Almuerzo completo en la isla',
      'Equipo de snorkeling y sillas/sombrillas de playa',
      'Seguro de viajero (póliza INS)',
    ],
    excluded: [
      'Bebidas alcohólicas o extras opcionales (banana boat, kayak)',
      'Transporte terrestre hasta Costa de Pájaros (cotizable aparte)',
      'Propinas voluntarias',
    ],
    whatToBring: [
      'Bloqueador solar biodegradable',
      'Traje de baño y paño de secado rápido',
      'Sombrero o gorra y lentes de sol',
      'Sandalias cómodas o zapatos acuáticos',
    ],
    bestSeason: 'Todo el año (época seca de diciembre a abril ofrece mayor claridad bajo el agua).',
  },
  {
    id: 'tour-2',
    slug: 'manglares-costa-de-pajaros-aves',
    title: 'Manglares de Costa de Pájaros & Avistamiento de Aves',
    subtitle: 'Expedición ecológica al amanecer por canales de mangle y humedales',
    category: 'Naturaleza y Aves',
    badge: 'Ecoturismo local',
    duration: '3.5 horas',
    schedule: '6:30 a.m. – 10:00 a.m.',
    departure: 'Muelle de Costa de Pájaros',
    groupSize: 'Máx. 10 personas',
    difficulty: 'Suave',
    minAge: 'Todas las edades',
    priceUsd: 55,
    priceCrc: 28500,
    rating: 5.0,
    reviewCount: 68,
    image:
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=1200&q=80',
    ],
    shortDescription:
      'Recorre en lancha silenciosa los manglares que dan nombre a nuestra comunidad, hogar de espátulas rosadas, garzas y monos cariblancos.',
    fullDescription:
      'Costa de Pájaros debe su nombre a la extraordinaria riqueza de aves que anidan en sus manglares e islotes cercanos. Este tour temprano aprovecha las horas de mayor actividad de fauna para navegar suavemente por canales naturales, observando aves migratorias y residentes sin perturbar el ecosistema.',
    highlights: [
      'Observación de espátula rosada, garza tigre, martín pescador y fragatas',
      'Posibilidad de avistar monos cariblancos, mapaches cangrejeros y cocodrilos',
      'Explicación sobre la importancia ecológica del manglar rojo y negro',
      'Ritmo pausado ideal para fotógrafos de naturaleza y familias',
    ],
    itinerary: [
      {
        time: '6:30 a.m.',
        title: 'Salida al amanecer desde Costa de Pájaros',
        description:
          'Café caliente antes de zarpar hacia los canales internos del manglar aprovechando la luz suave de la mañana.',
      },
      {
        time: '7:00 a.m.',
        title: 'Navegación por esteros y canales de mangle',
        description:
          'Recorrido a baja velocidad con paradas estratégicas para fotografía y observación con binoculares.',
        highlight: 'Binoculares incluidos',
      },
      {
        time: '8:45 a.m.',
        title: 'Islotes de anidación en el Golfo',
        description:
          'Acercamiento respetuoso a islotes donde descansan pelícanos pardos, cormoranes y fragatas.',
      },
      {
        time: '9:30 a.m.',
        title: 'Refrigerio típico y retorno',
        description:
          'Regreso al muelle con desayuno ligero tradicional (gallo pinto o empanadas caseras y fruta).',
      },
    ],
    included: [
      'Lancha silenciosa de bajo calado especial para manglares',
      'Guía naturalista local especializado en aves',
      'Préstamo de binoculares y guía ilustrada de aves',
      'Café, fruta y refrigerio típico al finalizar',
    ],
    excluded: [
      'Cámara fotográfica',
      'Propinas opcionales',
    ],
    whatToBring: [
      'Ropa fresca de colores neutros',
      'Repelente de insectos amigable con el ambiente',
      'Cámara o teléfono con buena carga',
      'Gorra y protector solar',
    ],
    bestSeason: 'Todo el año; de noviembre a marzo llegan miles de aves migratorias del norte.',
  },
  {
    id: 'tour-3',
    slug: 'parque-nacional-isla-san-lucas',
    title: 'Isla San Lucas: Historia, Senderos y Playa',
    subtitle: 'Visita guiada al Parque Nacional y antigua prisión histórica del Pacífico',
    category: 'Historia y Cultura',
    badge: 'Patrimonio Nacional',
    duration: '6 horas',
    schedule: '8:00 a.m. – 2:00 p.m.',
    departure: 'Muelle de Costa de Pájaros',
    groupSize: 'Máx. 14 personas',
    difficulty: 'Moderado',
    minAge: '8 años en adelante',
    priceUsd: 78,
    priceCrc: 40500,
    rating: 4.9,
    reviewCount: 94,
    image:
      'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    ],
    shortDescription:
      'Explora los relatos literarios y arquitectónicos de la Isla San Lucas combinados con miradores al golfo y descanso en Playa Cocos.',
    fullDescription:
      'Convertida en Parque Nacional, Isla San Lucas combina una de las historias más fascinantes de Costa Rica con bosque tropical seco en recuperación y playas tranquilas. Nuestro guía certificado narra los episodios históricos de la antigua isla-prisión mientras recorremos sus senderos y miradores.',
    highlights: [
      'Entrada incluida al Parque Nacional Isla San Lucas (SINAC)',
      'Recorrido histórico por los pabellones, iglesia y calabozo',
      'Avistamiento de monos aulladores, venados cola blanca e iguanas',
      'Tiempo de descanso y baño en Playa Cocos',
    ],
    itinerary: [
      {
        time: '8:00 a.m.',
        title: 'Zarpe desde Costa de Pájaros',
        description: 'Travesía panorámica por el sector central del Golfo de Nicoya.',
      },
      {
        time: '9:00 a.m.',
        title: 'Recorrido histórico guiado',
        description:
          'Caminata interpretativa por las estructuras históricas, grafitis preservados y relatos de la vida en la isla.',
      },
      {
        time: '11:15 a.m.',
        title: 'Sendero al mirador y Playa Cocos',
        description:
          'Caminata suave entre bosque seco hasta el mirador panorámico y baño refrescante en la playa.',
      },
      {
        time: '12:30 p.m.',
        title: 'Almuerzo y regreso',
        description:
          'Almuerzo fresco y navegación de vuelta hacia el muelle de Costa de Pájaros.',
      },
    ],
    included: [
      'Ticket de ingreso al Parque Nacional Isla San Lucas',
      'Transporte marítimo ida y vuelta',
      'Guía certificado bilingüe',
      'Hidratación, frutas y almuerzo típico',
    ],
    excluded: [
      'Gastos personales',
      'Transporte terrestre al muelle',
    ],
    whatToBring: [
      'Tenis o calzado cerrado cómodo para caminar',
      'Ropa ligera y traje de baño',
      'Botella reutilizable de agua',
      'Protector solar y sombrero',
    ],
    bestSeason: 'Todo el año.',
  },
  {
    id: 'tour-4',
    slug: 'bioluminiscencia-golfo-de-nicoya',
    title: 'Tour Nocturno de Bioluminiscencia',
    subtitle: 'Navega bajo las estrellas y observa el brillo mágico del plancton en el agua',
    category: 'Nocturno',
    badge: 'Experiencia única',
    duration: '3 horas',
    schedule: '5:30 p.m. – 8:30 p.m. (según fase lunar)',
    departure: 'Muelle de Costa de Pájaros',
    groupSize: 'Máx. 12 personas',
    difficulty: 'Suave',
    minAge: '6 años en adelante',
    priceUsd: 70,
    priceCrc: 36500,
    rating: 4.8,
    reviewCount: 115,
    image:
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80',
    ],
    shortDescription:
      'Al caer la noche, las aguas protegidas del Golfo de Nicoya se iluminan con destellos azul neón al contacto con tus manos.',
    fullDescription:
      'El Golfo de Nicoya es uno de los pocos lugares en el mundo donde la bioluminiscencia marina puede observarse con gran intensidad durante casi todo el año. Te llevamos en grupo pequeño a bahías protegidas y oscuras para nadar o contemplar desde la lancha este fenómeno natural inolvidable.',
    highlights: [
      'Salida al atardecer con vistas doradas sobre la península',
      'Explicación científica accesible sobre el fitoplancton bioluminiscente',
      'Posibilidad de nadar en aguas calmas y seguras con chaleco',
      'Programación optimizada según calendario lunar para máxima visibilidad',
    ],
    itinerary: [
      {
        time: '5:30 p.m.',
        title: 'Abordaje y atardecer en el Golfo',
        description:
          'Salida con las últimas luces del día disfrutando los tonos naranjas sobre las islas del golfo.',
      },
      {
        time: '6:30 p.m.',
        title: 'Llegada a bahía de aguas calmas',
        description:
          'Anclaje en zona protegida lejos de contaminación lumínica y charla de seguridad nocturna.',
      },
      {
        time: '6:45 p.m.',
        title: 'Inmersión y observación de bioluminiscencia',
        description:
          'Tiempo para nadar o agitar el agua viendo las estelas luminosas bajo las estrellas.',
        highlight: 'Chalecos y luces de seguridad incluidos',
      },
      {
        time: '8:00 p.m.',
        title: 'Snack caliente y regreso',
        description: 'Bebida caliente, bocadillo tradicional y retorno tranquilo al muelle.',
      },
    ],
    included: [
      'Navegación nocturna con capitán experimentado y luces reglamentarias',
      'Guía local bilingüe',
      'Chalecos salvavidas y flotadores',
      'Bebida caliente, agua y refrigerio ligero',
    ],
    excluded: [
      'Toalla personal',
      'Transporte terrestre al muelle',
    ],
    whatToBring: [
      'Traje de baño puesto y ropa seca para el regreso',
      'Paño grande',
      'Repelente aplicado antes de abordar',
    ],
    bestSeason: 'Todo el año, especialmente noches de luna nueva o cuarto menguante.',
  },
  {
    id: 'tour-5',
    slug: 'isla-chira-turismo-rural',
    title: 'Isla Chira: Cultura Pesquera & Gastronomía Local',
    subtitle: 'Inmersión comunitaria en la isla más grande del Golfo de Nicoya',
    category: 'Historia y Cultura',
    duration: '5.5 horas',
    schedule: '8:30 a.m. – 2:00 p.m.',
    departure: 'Muelle de Costa de Pájaros',
    groupSize: 'Máx. 12 personas',
    difficulty: 'Suave',
    minAge: 'Todas las edades',
    priceUsd: 72,
    priceCrc: 37500,
    rating: 4.9,
    reviewCount: 51,
    image:
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    ],
    shortDescription:
      'A pocos minutos de Costa de Pájaros, conoce proyectos liderados por mujeres de Isla Chira, sus senderos y cocina tradicional.',
    fullDescription:
      'Un recorrido auténtico de turismo rural comunitario a muy corta distancia de Costa de Pájaros. Descubrirás cómo viven las familias isleñas del Golfo de Nicoya, visitarás proyectos de conservación de moluscos y disfrutarás de un almuerzo casero cocinado a la leña.',
    highlights: [
      'Travesía corta de 20 minutos desde Costa de Pájaros',
      'Visita a proyecto comunitario de turismo rural y artesanías',
      'Caminata suave por senderos con vistas panorámicas del golfo',
      'Almuerzo tradicional preparado por cocineras locales',
    ],
    itinerary: [
      {
        time: '8:30 a.m.',
        title: 'Salida desde Costa de Pájaros',
        description: 'Cruce corto y tranquilo hacia el embarcadero de Isla Chira.',
      },
      {
        time: '9:00 a.m.',
        title: 'Recorrido comunitario y sendero natural',
        description:
          'Visita a iniciativas locales de conservación y caminata entre árboles nativos.',
      },
      {
        time: '12:00 m.d.',
        title: 'Almuerzo casero isleño',
        description:
          'Degustación de recetas tradicionales del golfo con tortillas hechas a mano.',
      },
      {
        time: '2:00 p.m.',
        title: 'Retorno a Costa de Pájaros',
        description: 'Regreso por aguas calmas al punto de partida.',
      },
    ],
    included: [
      'Lancha ida y vuelta desde Costa de Pájaros',
      'Guía local y aporte directo a la comunidad anfitriona',
      'Almuerzo típico y bebidas naturales',
    ],
    excluded: [
      'Compra de artesanías locales',
    ],
    whatToBring: [
      'Calzado cómodo para caminar',
      'Gorra, bloqueador y cámara',
      'Efectivo en colones si deseas comprar artesanías',
    ],
    bestSeason: 'Todo el año.',
  },
  {
    id: 'tour-6',
    slug: 'atardecer-golfo-pesca-artesanal',
    title: 'Atardecer en el Golfo & Pesca Artesanal Privada',
    subtitle: 'Charter privado para familias o grupos de amigos con ceviche fresco a bordo',
    category: 'Privado y Pesca',
    badge: 'Tour privado',
    duration: '4 horas',
    schedule: '2:00 p.m. – 6:00 p.m.',
    departure: 'Muelle de Costa de Pájaros',
    groupSize: 'Privado (1 a 8 personas)',
    difficulty: 'Suave',
    minAge: 'Todas las edades',
    priceUsd: 290,
    priceCrc: 150000,
    rating: 5.0,
    reviewCount: 39,
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
    ],
    shortDescription:
      'Reserva la lancha exclusiva para tu grupo: pesca responsable en el Golfo de Nicoya, música a bordo y el mejor atardecer del Pacífico.',
    fullDescription:
      'Diseñado para quienes buscan privacidad y ritmo propio. Nuestro capitán te lleva a puntos conocidos de pesca costera (pargo, corvina, macarela) con práctica responsable y, al caer la tarde, anclamos frente al horizonte del Golfo para disfrutar ceviche fresco y frutas.',
    highlights: [
      'Lancha privada exclusiva para tu familia o grupo (hasta 8 personas)',
      'Equipo completo de pesca costera incluido',
      'Ceviche artesanal fresco, frutas y bebidas frías a bordo',
      'Horario flexible para capturar la hora dorada en el Golfo de Nicoya',
    ],
    itinerary: [
      {
        time: '2:00 p.m.',
        title: 'Embarque privado en Costa de Pájaros',
        description: 'Bienvenida a bordo y salida hacia los bajos de pesca del golfo.',
      },
      {
        time: '2:30 p.m.',
        title: 'Sesión de pesca artesanal guiada',
        description:
          'Práctica de pesca costera con asistencia del capitán para principiantes o expertos.',
      },
      {
        time: '4:45 p.m.',
        title: 'Ceviche y contemplación del atardecer',
        description:
          'Parada en aguas tranquilas para disfrutar del ocaso sobre el mar y las islas.',
      },
      {
        time: '6:00 p.m.',
        title: 'Retorno al muelle',
        description: 'Regreso al muelle de Costa de Pájaros.',
      },
    ],
    included: [
      'Lancha privada con capitán y marinero',
      'Cañas, carnada y equipo de pesca costera',
      'Hielera con agua, jugos, frutas y ceviche fresco',
      'Equipo de seguridad y póliza INS',
    ],
    excluded: [
      'Bebidas alcohólicas (pueden traer su propia hielera sin costo adicional)',
    ],
    whatToBring: [
      'Lentes polarizados y sombrero',
      'Camisa manga larga con protección UV',
      'Bloqueador solar',
    ],
    bestSeason: 'Todo el año; atardeceres despejados espectaculares de diciembre a mayo.',
  },
];
