import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../../data/company';

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl(
        'Hola, me gustaría recibir información sobre los toures en el Golfo de Nicoya desde Costa de Pájaros.',
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Contáctanos por WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-emerald-700"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
