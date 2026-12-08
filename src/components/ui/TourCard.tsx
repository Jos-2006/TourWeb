import { Clock, MapPin, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Tour } from '../../data/tours';

interface TourCardProps {
  tour: Tour;
  onQuickView?: (tour: Tour) => void;
  onBook?: (tour: Tour) => void;
}

export function TourCard({ tour, onQuickView, onBook }: TourCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-56 overflow-hidden bg-slate-200">
        <img
          src={tour.image}
          alt={tour.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-teal-900 shadow-sm">
            {tour.category}
          </span>
          {tour.badge && (
            <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950 shadow-sm">
              {tour.badge}
            </span>
          )}
        </div>
        <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-white">
          <div className="flex items-center gap-1.5 rounded-full bg-slate-950/70 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{tour.rating.toFixed(1)}</span>
            <span className="text-slate-300">({tour.reviewCount})</span>
          </div>
          <span className="rounded-full bg-slate-950/70 px-2.5 py-1 text-xs font-medium backdrop-blur-sm">
            {tour.duration}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-xl font-bold leading-snug text-slate-900">
          {tour.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {tour.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-stone-100 pt-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-teal-700" />
            {tour.schedule}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5 text-teal-700" />
            {tour.groupSize}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-teal-700" />
            Costa de Pájaros
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            <span className="block text-xs text-slate-500">Desde</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-teal-800">
                ₡{tour.priceCrc.toLocaleString('es-CR')}
              </span>
              <span className="text-xs font-medium text-slate-500">
                / ${tour.priceUsd} USD
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onQuickView ? (
              <button
                type="button"
                onClick={() => onQuickView(tour)}
                className="rounded-xl border border-teal-700 px-3.5 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-50"
              >
                Ver itinerario
              </button>
            ) : (
              <Link
                to={`/toures/${tour.slug}`}
                className="rounded-xl border border-teal-700 px-3.5 py-2 text-xs font-semibold text-teal-800 transition hover:bg-teal-50"
              >
                Ver detalle
              </Link>
            )}
            {onBook && (
              <button
                type="button"
                onClick={() => onBook(tour)}
                className="rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-teal-800"
              >
                Consultar
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
