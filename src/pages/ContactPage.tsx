import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { COMPANY, getWhatsAppUrl } from '../data/company';
import { TOURS } from '../data/tours';

export function ContactPage() {
  const [name, setName] = useState('');
  const [tourTitle, setTourTitle] = useState(TOURS[0].title);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  const whatsappBody = `Hola, soy ${name || 'un viajero'}. Me interesa el tour "${tourTitle}". ${message}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <span className="text-xs font-bold tracking-wider text-teal-700 uppercase">
          Ubicación y Reservas
        </span>
        <h1 className="mt-1 font-serif text-4xl font-bold text-slate-900">
          Contáctanos en Costa de Pájaros
        </h1>
        <p className="mt-2 text-slate-600">
          Estamos en Manzanillo de Puntarenas, frente al Golfo de Nicoya.
          Escríbenos para consultar fechas, tarifas de grupo o transporte.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
            <h2 className="font-serif text-xl font-bold text-slate-900">
              Información de salida
            </h2>
            <ul className="mt-4 space-y-4 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <strong className="block text-slate-900">
                    Punto de embarque
                  </strong>
                  <span>{COMPANY.departurePoint}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <strong className="block text-slate-900">
                    Horario de atención
                  </strong>
                  <span>{COMPANY.hours}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <strong className="block text-slate-900">
                    Teléfono / WhatsApp
                  </strong>
                  <span>{COMPANY.phoneDisplay}</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
                <div>
                  <strong className="block text-slate-900">Correo</strong>
                  <span>{COMPANY.email}</span>
                </div>
              </li>
            </ul>

            <a
              href={getWhatsAppUrl(
                'Hola, necesito indicaciones para llegar al muelle de Costa de Pájaros.',
              )}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Chatear por WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Envíanos tu consulta
            </h2>

            {sent ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                <p className="font-semibold text-emerald-950">
                  ¡Mensaje listo para enviar!
                </p>
                <p className="mt-1 text-sm text-emerald-800">
                  Haz clic abajo para enviarlo directamente a nuestro WhatsApp y
                  confirmar disponibilidad al instante.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl(whatsappBody)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Abrir en WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700"
                  >
                    Editar consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Tu nombre
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Carlos Méndez"
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Tour de interés
                  </label>
                  <select
                    value={tourTitle}
                    onChange={(e) => setTourTitle(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
                  >
                    {TOURS.map((t) => (
                      <option key={t.id} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Fecha aproximada, cantidad de personas y consultas
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ej. Somos 4 adultos y 2 niños, nos gustaría ir el sábado..."
                    className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
                >
                  <Send className="h-4 w-4" />
                  Enviar consulta
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
