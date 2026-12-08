export const COMPANY = {
  name: 'Costa de Pájaros Tours',
  tagline: 'Experiencias auténticas en el Golfo de Nicoya',
  locationShort: 'Costa de Pájaros, Puntarenas, Costa Rica',
  departurePoint:
    'Muelle de Costa de Pájaros, Manzanillo de Puntarenas (Golfo de Nicoya)',
  whatsappNumber: '50680000000',
  phoneDisplay: '+506 8000-0000',
  email: 'reservas@costadepajarostours.cr',
  hours: 'Todos los días · 6:30 a.m. – 8:00 p.m.',
  foundedYear: 2016,
  stats: [
    { label: 'Años navegando el Golfo', value: '10+' },
    { label: 'Calificación promedio', value: '4.9 ★' },
    { label: 'Grupos pequeños', value: 'Máx. 14' },
    { label: 'Embarcaciones aseguradas', value: '100% INS' },
  ],
  trustPillars: [
    {
      title: 'Capitanes y guías locales',
      description:
        'Nacidos y criados en Costa de Pájaros; conocemos cada marea, manglar e isla del Golfo de Nicoya.',
    },
    {
      title: 'Salidas directas sin multitudes',
      description:
        'Embarcaciones cómodas para grupos pequeños con atención cercana, lejos de los mega-catamaranes.',
    },
    {
      title: 'Seguridad y pólizas al día',
      description:
        'Lanchas con permisos de navegación vigentes, chalecos salvavidas certificados y póliza del INS.',
    },
    {
      title: 'Turismo sostenible y comunitario',
      description:
        'Apoyamos a familias pescadoras, cocineras locales y proyectos de conservación de manglares.',
    },
  ],
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
