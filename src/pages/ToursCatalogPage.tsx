import { Search } from 'lucide-react';
import { useState } from 'react';
import { InquiryModal } from '../components/ui/InquiryModal';
import { TourCard } from '../components/ui/TourCard';
import { TOUR_CATEGORIES, TOURS, type Tour } from '../data/tours';

export function ToursCatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [query, setQuery] = useState('');
  const [bookingTour, setBookingTour] = useState<Tour | null>(null);

  const filteredTours = TOURS.filter((tour) => {
    const matchesCategory =
      selectedCategory === 'Todos' || tour.category === selectedCategory;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      tour.title.toLowerCase().includes(q) ||
      tour.shortDescription.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <span className="text-xs font-bold tracking-wider text-teal-700 uppercase">
          Catálogo completo
        </span>
        <h1 className="mt-1 font-serif text-4xl font-bold text-slate-900">
          Toures desde Costa de Pájaros
        </h1>
        <p className="mt-2 text-slate-600">
          Explora nuestras rutas por islas, manglares, historia y naturaleza en
          el Golfo de Nicoya, Puntarenas.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {TOUR_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedCategory === category
                  ? 'bg-teal-700 text-white'
                  : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar tour o destino..."
            className="w-full rounded-xl border border-stone-300 py-2 pr-3 pl-9 text-sm focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 focus:outline-none"
          />
        </div>
      </div>

      {/* Results */}
      {filteredTours.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="font-semibold text-slate-800">
            No encontramos toures con ese filtro.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Todos');
              setQuery('');
            }}
            className="mt-3 text-sm font-semibold text-teal-700 hover:underline"
          >
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTours.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onBook={(t) => setBookingTour(t)}
            />
          ))}
        </div>
      )}

      <InquiryModal tour={bookingTour} onClose={() => setBookingTour(null)} />
    </div>
  );
}
