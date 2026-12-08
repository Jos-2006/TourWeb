import {
  ArrowLeft,
  Calendar,
  Check,
  MessageCircle,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FaqAccordion } from '../components/ui/FaqAccordion';
import { InclusionsList } from '../components/ui/InclusionsList';
import { InquiryModal } from '../components/ui/InquiryModal';
import { ItineraryAccordion } from '../components/ui/ItineraryAccordion';
import { SpecsGrid } from '../components/ui/SpecsGrid';
import { getWhatsAppUrl } from '../data/company';
import { FAQS } from '../data/faqs';
import { TOURS, type Tour } from '../data/tours';

export function TourDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tour = TOURS.find((t) => t.slug === slug);
  const [bookingTour, setBookingTour] = useState<Tour | null>(null);

  if (!tour) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-3xl font-bold text-slate-900">
          Tour no encontrado
        </h1>
        <p className="mt-2 text-slate-600">
          El recorrido que buscas no está disponible o cambió de enlace.
        </p>
        <Link
          to="/toures"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb & Hero */}
      <section className="bg-slate-950 text-white">
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
          <nav className="mb-4 flex items-center gap-2 text-xs text-slate-300">
            <Link to="/" className="hover:text-white">
              Inicio
            </Link>
            <span>/</span>
            <Link to="/toures" className="hover:text-white">
              Toures
            </Link>
            <span>/</span>
            <span className="text-amber-300">{tour.title}</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-teal-700 px-3 py-1 text-xs font-semibold">
                  {tour.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {tour.rating.toFixed(1)} ({tour.reviewCount} reseñas)
                </span>
              </div>
              <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl lg:text-5xl">
                {tour.title}
              </h1>
              <p className="mt-3 text-base text-slate-300">{tour.subtitle}</p>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="h-64 w-full object-cover sm:h-72"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jump-to Anchor Bar */}
      <div className="sticky top-[104px] z-30 border-b border-stone-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto px-4 py-3 text-xs font-semibold text-slate-600 sm:px-6">
          <a href="#resumen" className="shrink-0 hover:text-teal-700">
            Resumen y ficha
          </a>
          <a href="#itinerario" className="shrink-0 hover:text-teal-700">
            Itinerario
          </a>
          <a href="#inclusiones" className="shrink-0 hover:text-teal-700">
            Qué incluye
          </a>
          <a href="#preguntas" className="shrink-0 hover:text-teal-700">
            Preguntas frecuentes
          </a>
        </div>
      </div>

      {/* Main Content + Sticky Sidebar */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section id="resumen" className="scroll-mt-36 space-y-6">
            <SpecsGrid tour={tour} />

            <div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                Sobre este recorrido
              </h2>
              <p className="mt-3 leading-relaxed text-slate-600">
                {tour.fullDescription}
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-bold text-slate-900">
                Lo más destacado
              </h3>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {tour.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl border border-stone-200 bg-white p-3.5 text-sm text-slate-700"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 text-sm text-teal-950">
              <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-teal-700" />
              <div>
                <span className="font-semibold">Mejor época para ir: </span>
                <span>{tour.bestSeason}</span>
              </div>
            </div>
          </section>

          <section id="itinerario" className="scroll-mt-36">
            <h2 className="mb-3 font-serif text-2xl font-bold text-slate-900">
              Itinerario paso a paso
            </h2>
            <ItineraryAccordion steps={tour.itinerary} />
          </section>

          <section id="inclusiones" className="scroll-mt-36">
            <h2 className="mb-4 font-serif text-2xl font-bold text-slate-900">
              Qué incluye y recomendaciones
            </h2>
            <InclusionsList
              included={tour.included}
              excluded={tour.excluded}
              whatToBring={tour.whatToBring}
            />
          </section>

          <section id="preguntas" className="scroll-mt-36">
            <h2 className="mb-4 font-serif text-2xl font-bold text-slate-900">
              Antes de viajar
            </h2>
            <FaqAccordion items={FAQS.slice(0, 4)} />
          </section>
        </div>

        {/* Sticky Booking Card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-40 rounded-2xl border border-stone-200 bg-white p-6 shadow-md">
            <span className="text-xs font-semibold tracking-wider text-teal-700 uppercase">
              Tarifa transparente
            </span>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">
                ₡{tour.priceCrc.toLocaleString('es-CR')}
              </span>
              <span className="text-sm font-medium text-slate-500">
                (${tour.priceUsd} USD)
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Salida: {tour.departure} · {tour.schedule}
            </p>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => setBookingTour(tour)}
                className="w-full rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
              >
                Consultar disponibilidad
              </button>
              <a
                href={getWhatsAppUrl(
                  `Hola, quiero consultar por el tour: ${tour.title}`,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-600 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                <MessageCircle className="h-4 w-4" />
                Escribir por WhatsApp
              </a>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-stone-100 pt-4 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600" />
                <span>Reprogramación o reembolso 100% por mal tiempo</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600" />
                <span>Embarcaciones con póliza INS y capitanes locales</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600" />
                <span>Sin intermediarios · Atención directa</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      <InquiryModal tour={bookingTour} onClose={() => setBookingTour(null)} />
    </div>
  );
}
