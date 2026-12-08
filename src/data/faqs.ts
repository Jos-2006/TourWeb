export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: '¿Desde dónde salen exactamente los toures?',
    answer:
      'Todos nuestros recorridos zarpan desde el Muelle de Costa de Pájaros, en Manzanillo de Puntarenas (Golfo de Nicoya). Al confirmar tu reserva te enviamos la ubicación exacta en Google Maps y Waze, además de indicaciones de parqueo seguro.',
  },
  {
    id: 'faq-2',
    question: '¿Cómo reservo y qué métodos de pago aceptan?',
    answer:
      'Puedes solicitar disponibilidad directamente por WhatsApp o mediante el formulario de consulta. Aceptamos SINPE Móvil, transferencia bancaria y tarjeta; para grupos ofrecemos facilidades de reserva con adelanto.',
  },
  {
    id: 'faq-3',
    question: '¿Qué pasa si hay mal tiempo o marea alta?',
    answer:
      'La seguridad es prioridad. Monitoreamos el clima y las condiciones del Golfo de Nicoya constantemente. Si el capitán determina que no es seguro navegar, reprogramamos tu tour sin costo o realizamos el reembolso del 100% de tu adelanto.',
  },
  {
    id: 'faq-4',
    question: '¿Los toures son aptos para niños y adultos mayores?',
    answer:
      'Sí. La mayoría de nuestros recorridos tienen dificultad suave y embarcaciones estables con techo y chalecos salvavidas para todas las tallas. Para Isla San Lucas recomendamos calzado cómodo por la caminata en senderos.',
  },
  {
    id: 'faq-5',
    question: '¿Tienen opciones de alimentación vegetariana o sin gluten?',
    answer:
      'Claro que sí. Al momento de reservar indícanos tus requerimientos alimenticios (vegetariano, vegano o sin gluten) y nuestro equipo de cocina en la zona los preparará con gusto.',
  },
];
