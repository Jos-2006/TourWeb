import { ArrowRight, Compass, MapPin, ShieldCheck, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { InquiryModal } from '../components/ui/InquiryModal';
import { TourCard } from '../components/ui/TourCard';
import { COMPANY } from '../data/company';
import { TESTIMONIALS } from '../data/testimonials';
import { TOUR_CATEGORIES, TOURS, type Tour } from '../data/tours';

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [bookingTour, setBookingTour] = useState<Tour | null>(null);

  const filteredTours =
    selectedCategory === 'Todos'
      ? TOURS
      : TOURS.filter((t) => t.category === selectedCategory);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=80"
          alt="Golfo de Nicoya desde Costa de Pájaros"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/30" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-950/70 px-3.5 py-1 text-xs font-semibold text-teal-200 backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-amber-300" />
              Costa de Pájaros · Golfo de Nicoya, Puntarenas
            </span>
            <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Navega el Golfo de Nicoya con guías locales
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
              Salidas directas desde Costa de Pájaros hacia Isla Tortuga, Isla
              San Lucas, manglares de aves, Isla Chira y bioluminiscencia.
              Grupos pequeños, trato cercano y seguridad certificada.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/toures"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-amber-300"
              >
                Explorar toures
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Cómo llegar al muelle
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {COMPANY.stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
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

      {/* Featured Tours with Category Tabs */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-wider text-teal-700 uppercase">
              Experiencias locales
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
              Nuestros toures por el Golfo de Nicoya
            </h2>
          </div>
          <Link
            to="/toures"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:underline"
          >
            Ver catálogo completo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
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
              onBook={(t) => setBookingTour(t)}
            />
          ))}
        </div>
      </section>

      {/* Why Travel With Us */}
      <section className="bg-teal-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
              ¿Por qué elegirnos?
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold">
              Hospitalidad auténtica desde Costa de Pájaros
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY.trustPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-teal-800/80 bg-teal-900/50 p-6"
              >
                <ShieldCheck className="h-6 w-6 text-amber-300" />
                <h3 className="mt-4 font-serif text-lg font-bold">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-teal-100/85">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold tracking-wider text-teal-700 uppercase">
            Reseñas verificadas
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-slate-900">
            Lo que dicen nuestros viajeros
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex gap-0.5">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  “{item.quote}”
                </p>
              </div>
              <footer className="mt-5 border-t border-stone-100 pt-3">
                <p className="text-sm font-bold text-slate-900">
                  {item.author}
                </p>
                <p className="text-xs text-slate-500">
                  {item.origin} · {item.tourName}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-teal-800 to-teal-950 p-8 text-white sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 uppercase">
              <Compass className="h-4 w-4" />
              Tours privados o grupales
            </div>
            <h2 className="mt-2 font-serif text-3xl font-bold">
              ¿Planeas una salida en familia o grupo?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-teal-100">
              Escríbenos y armamos un itinerario a tu medida saliendo desde
              Costa de Pájaros, Puntarenas.
            </p>
          </div>
          <Link
            to="/contacto"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
          >
            Solicitar cotización
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <InquiryModal tour={bookingTour} onClose={() => setBookingTour(null)} />
    </div>
  );
}
