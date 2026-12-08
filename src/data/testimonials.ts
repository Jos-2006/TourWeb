export interface Testimonial {
  id: string;
  author: string;
  origin: string;
  tourName: string;
  rating: number;
  quote: string;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    author: 'Camila & Andrés Mora',
    origin: 'San José, Costa Rica',
    tourName: 'Isla Tortuga: Día Completo',
    rating: 5,
    quote:
      'Salir desde Costa de Pájaros fue un acierto total: lancha cómoda, grupo pequeño y vimos delfines camino a la isla. El almuerzo estuvo delicioso.',
    date: 'Noviembre 2026',
  },
  {
    id: 'rev-2',
    author: 'Daniela Rojas',
    origin: 'Alajuela, Costa Rica',
    tourName: 'Manglares de Costa de Pájaros',
    rating: 5,
    quote:
      'El guía conoce cada rincón del manglar. Vimos espátulas rosadas, monos y garzas sin ruido ni prisas. Muy recomendado para ir en familia.',
    date: 'Octubre 2026',
  },
  {
    id: 'rev-3',
    author: 'Marcus & Elena Vance',
    origin: 'Toronto, Canadá',
    tourName: 'Tour Nocturno de Bioluminiscencia',
    rating: 5,
    quote:
      'Nadar rodeados de destellos azules en el Golfo de Nicoya fue lo mejor de nuestro viaje a Costa Rica. Excelente organización y seguridad.',
    date: 'Septiembre 2026',
  },
  {
    id: 'rev-4',
    author: 'Familia Jiménez Quesada',
    origin: 'Heredia, Costa Rica',
    tourName: 'Isla San Lucas: Historia y Playa',
    rating: 5,
    quote:
      'Aprendimos muchísimo de la historia de San Lucas y luego disfrutamos Playa Cocos. Todo puntual, limpio y con trato muy cercano.',
    date: 'Agosto 2026',
  },
];
