import { Check, MessageCircle, Star, X } from 'lucide-react';
import type { Tour } from '../../data/tours';
import { InclusionsList } from './InclusionsList';
import { ItineraryAccordion } from './ItineraryAccordion';
import { SpecsGrid } from './SpecsGrid';

interface TourDetailModalProps {
  tour: Tour | null;
  onClose: () => void;
  onBook: (tour: Tour) => void;
}

export function TourDetailModal({
  tour,
  onClose,
  onBook,
}: TourDetailModalProps) {
  if (!tour) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-detail-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-stone-50 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del tour"
          className="sticky top-4 right-4 z-10 float-right m-4 rounded-full bg-white/95 p-2 text-slate-700 shadow-md transition hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-64 sm:h-80">
          <img
            src={tour.image}
            alt={tour.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
          <div className="absolute right-6 bottom-6 left-6 text-white">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-teal-600 px-3 py-1 text-xs font-semibold">
                {tour.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-medium">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {tour.rating.toFixed(1)} ({tour.reviewCount} reseñas)
              </span>
            </div>
            <h2
              id="tour-detail-modal-title"
              className="font-serif text-2xl font-bold sm:text-3xl"
            >
              {tour.title}
            </h2>
            <p className="mt-1 text-sm text-slate-200">{tour.subtitle}</p>
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <SpecsGrid tour={tour} />

          <div>
            <h3 className="font-serif text-xl font-bold text-slate-900">
              Descripción de la experiencia
            </h3>
            <p className="mt-2 leading-relaxed text-slate-600">
              {tour.fullDescription}
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {tour.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 rounded-xl bg-white p-3 text-sm text-slate-700 shadow-xs"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-serif text-xl font-bold text-slate-900">
              Itinerario estimado
            </h3>
            <ItineraryAccordion steps={tour.itinerary} />
          </div>

          <div>
            <h3 className="mb-3 font-serif text-xl font-bold text-slate-900">
              Detalles e inclusiones
            </h3>
            <InclusionsList
              included={tour.included}
              excluded={tour.excluded}
              whatToBring={tour.whatToBring}
            />
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-teal-900 p-6 text-white sm:flex-row sm:items-center">
            <div>
              <span className="text-xs text-teal-200">Tarifa por persona</span>
              <p className="text-2xl font-bold">
                ₡{tour.priceCrc.toLocaleString('es-CR')}{' '}
                <span className="text-sm font-normal text-teal-200">
                  (${tour.priceUsd} USD)
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook(tour);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              <MessageCircle className="h-4 w-4" />
              Consultar disponibilidad
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
