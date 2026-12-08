import {
  Anchor,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { InquiryModal } from '../components/ui/InquiryModal';
import { TourCard } from '../components/ui/TourCard';
import { TourDetailModal } from '../components/ui/TourDetailModal';
import { COMPANY, getWhatsAppUrl } from '../data/company';
import { FAQS } from '../data/faqs';
import { TESTIMONIALS } from '../data/testimonials';
import { TOUR_CATEGORIES, TOURS, type Tour } from '../data/tours';

export function SinglePageView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [detailTour, setDetailTour] = useState<Tour | null>(null);
  const [bookingTour, setBookingTour] = useState<Tour | null>(null);

  const filteredTours =
    selectedCategory === 'Todos'
      ? TOURS
      : TOURS.filter((t) => t.category === selectedCategory);

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Elige tu experiencia',
      description:
        'Revisa los itinerarios, horarios y precios transparentes de nuestros toures por el Golfo de Nicoya.',
    },
    {
      step: '02',
      title: 'Consulta por WhatsApp',
      description:
        'Confirmamos cupos, mareas y requerimientos especiales (como dieta o tour privado) en minutos.',
    },
    {
      step: '03',
      title: 'Zarpa desde Costa de Pájaros',
      description:
        'Te recibimos en el muelle con café fresco y todo listo para vivir un día inolvidable en el mar.',
    },
  ];

  return (
    <div>
      {/* #inicio - Hero */}
      <section
        id="inicio"
        className="relative overflow-hidden bg-slate-950 text-white"
      >
        <img
          src="https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1800&q=80"
          alt="Atardecer y playa en el Golfo de Nicoya"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/60 to-slate-950/90" />

        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:py-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-slate-950/70 px-4 py-1.5 text-xs font-semibold text-amber-300 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5" />
            Costa de Pájaros · Golfo de Nicoya, Puntarenas
          </span>
          <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Descubre el Golfo de Nicoya desde su corazón costero
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Isla Tortuga, manglares llenos de vida, Isla San Lucas, Isla Chira y
            bioluminiscencia nocturna. Todo en una experiencia cercana, segura y
            100% local.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#toures"
              className="rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-amber-300"
            >
              Ver toures e itinerarios
            </a>
            <a
              href={getWhatsAppUrl(
                'Hola, vi la página web y quiero información sobre los toures desde Costa de Pájaros.',
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {COMPANY.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-2xl font-bold text-teal-800 sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* #toures - Filterable Tours + Quick Detail Modal */}
      <section
        id="toures"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6"
      >
        <div className="text-center">
          <span className="text-xs font-bold tracking-wider text-teal-700 uppercase">
            Experiencias desde Costa de Pájaros
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900 sm:text-4xl">
            Nuestros Toures en el Golfo
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
            Haz clic en <strong>Ver itinerario</strong> en cualquier tarjeta para
            revisar horarios, qué incluye y recomendaciones sin salir de esta
            página.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {TOUR_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === category
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'border border-stone-200 bg-white text-slate-700 hover:bg-stone-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onQuickView={(t) => setDetailTour(t)}
              onBook={(t) => setBookingTour(t)}
            />
          ))}
        </div>
      </section>

      {/* #como-funciona */}
      <section
        id="como-funciona"
        className="scroll-mt-24 border-y border-stone-200 bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold tracking-wider text-teal-700 uppercase">
              Simple y sin complicaciones
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              ¿Cómo funciona tu reserva?
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {howItWorksSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-6"
              >
                <span className="font-serif text-3xl font-bold text-teal-700/40">
                  {item.step}
                </span>
                <h3 className="mt-2 font-serif text-xl font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* #nosotros - Story + Trust + Testimonials */}
      <section
        id="nosotros"
        className="scroll-mt-24 bg-teal-950 py-16 text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                Sobre nosotros
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold">
                Capitanes nacidos en el Golfo de Nicoya
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-teal-100">
                Operamos desde el muelle de Costa de Pájaros en Manzanillo de
                Puntarenas. Conocemos las rutas más tranquilas, los mejores
                puntos de avistamiento y trabajamos mano a mano con la
                comunidad.
              </p>
              <div className="mt-6 flex items-center gap-3 rounded-xl border border-teal-800 bg-teal-900/60 p-4 text-xs text-teal-100">
                <Anchor className="h-5 w-5 shrink-0 text-amber-300" />
                <span>{COMPANY.departurePoint}</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {COMPANY.trustPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-teal-800 bg-teal-900/50 p-5"
                >
                  <ShieldCheck className="h-5 w-5 text-amber-300" />
                  <h3 className="mt-3 font-serif text-lg font-bold">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-teal-100/85">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-teal-800/80 bg-teal-900/40 p-5"
              >
                <div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-teal-100">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="mt-4 border-t border-teal-800/60 pt-3">
                  <p className="text-xs font-bold text-white">{item.author}</p>
                  <p className="text-[11px] text-teal-200/80">
                    {item.tourName}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* #preguntas */}
      <section
        id="preguntas"
        className="mx-auto max-w-4xl scroll-mt-24 px-4 py-16 sm:px-6"
      >
        <div className="text-center">
          <span className="text-xs font-bold tracking-wider text-teal-700 uppercase">
            Información útil
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
            Preguntas frecuentes
          </h2>
        </div>
        <div className="mt-8">
          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* #contacto */}
      <section
        id="contacto"
        className="scroll-mt-24 border-t border-stone-200 bg-white py-16"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 rounded-3xl bg-stone-100 p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-teal-700 uppercase">
                <Compass className="h-4 w-4" />
                Costa de Pájaros, Puntarenas
              </div>
              <h2 className="mt-2 font-serif text-3xl font-bold text-slate-900">
                ¿Listo para navegar el Golfo de Nicoya?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Escríbenos directamente para confirmar disponibilidad, salidas
                privadas o transporte hacia el muelle.
              </p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-4 w-4 text-teal-700" />
                  {COMPANY.phoneDisplay}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-teal-700" />
                  Manzanillo, Puntarenas
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={getWhatsAppUrl(
                  'Hola, me gustaría reservar o consultar por un tour desde Costa de Pájaros.',
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Reservar por WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setBookingTour(TOURS[0])}
                className="rounded-xl border border-teal-700 bg-white px-6 py-3.5 text-sm font-semibold text-teal-800 transition hover:bg-teal-50"
              >
                Formulario de consulta
              </button>
            </div>
          </div>
        </div>
      </section>

      <TourDetailModal
        tour={detailTour}
        onClose={() => setDetailTour(null)}
        onBook={(t) => setBookingTour(t)}
      />
      <InquiryModal tour={bookingTour} onClose={() => setBookingTour(null)} />
    </div>
  );
}
