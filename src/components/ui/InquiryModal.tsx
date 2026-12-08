import { MessageCircle, Send, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { getWhatsAppUrl } from '../../data/company';
import type { Tour } from '../../data/tours';

interface InquiryModalProps {
  tour: Tour | null;
  onClose: () => void;
}

export function InquiryModal({ tour, onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!tour) return null;

  function buildMessage() {
    if (!tour) return '';
    return [
      `Hola, me gustaría consultar disponibilidad para el tour: *${tour.title}*`,
      `• Nombre: ${name || 'Por confirmar'}`,
      `• Fecha tentativa: ${date || 'Flexible'}`,
      `• Personas: ${adults} adultos, ${children} niños`,
      notes ? `• Notas: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-stone-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
          Consultar disponibilidad
        </span>
        <h3
          id="inquiry-modal-title"
          className="mt-1 pr-8 font-serif text-2xl font-bold text-slate-900"
        >
          {tour.title}
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          ₡{tour.priceCrc.toLocaleString('es-CR')} (${tour.priceUsd} USD) ·{' '}
          {tour.schedule}
        </p>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center">
            <p className="font-semibold text-emerald-950">
              ¡Consulta preparada con éxito!
            </p>
            <p className="mt-1 text-sm text-emerald-800">
              Puedes enviarla directamente por WhatsApp para recibir respuesta
              inmediata de nuestro equipo en Costa de Pájaros.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <a
                href={getWhatsAppUrl(buildMessage())}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Enviar por WhatsApp
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-stone-50"
              >
                Cerrar
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Nombre completo
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Laura Solano"
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-3 sm:col-span-1">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Fecha deseada
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Adultos
                </label>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Niños
                </label>
                <input
                  type="number"
                  min={0}
                  max={15}
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Notas o dieta especial (opcional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. Opción vegetariana, consulta de parqueo o transporte..."
                className="w-full rounded-xl border border-stone-300 px-3.5 py-2 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2 pt-2 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                <Send className="h-4 w-4" />
                Preparar consulta
              </button>
              <a
                href={getWhatsAppUrl(buildMessage())}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-600 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp directo
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
