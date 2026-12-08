import { Compass, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../../data/company';
import { TOURS } from '../../data/tours';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600">
              <Compass className="h-5 w-5" />
            </div>
            <span className="font-serif text-lg font-bold">{COMPANY.name}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Operador turístico local en Costa de Pájaros, Puntarenas. Navegamos
            el Golfo de Nicoya en grupos pequeños con enfoque sostenible.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white">Toures populares</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {TOURS.slice(0, 4).map((tour) => (
              <li key={tour.id}>
                <Link
                  to={`/toures/${tour.slug}`}
                  className="text-slate-400 transition hover:text-amber-300"
                >
                  {tour.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Navegación</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="text-slate-400 hover:text-amber-300">
                Inicio (Multi-Page)
              </Link>
            </li>
            <li>
              <Link
                to="/single-page"
                className="text-slate-400 hover:text-amber-300"
              >
                Versión Single Page
              </Link>
            </li>
            <li>
              <Link
                to="/toures"
                className="text-slate-400 hover:text-amber-300"
              >
                Catálogo de Toures
              </Link>
            </li>
            <li>
              <Link
                to="/nosotros"
                className="text-slate-400 hover:text-amber-300"
              >
                Nuestra Historia
              </Link>
            </li>
            <li>
              <Link
                to="/contacto"
                className="text-slate-400 hover:text-amber-300"
              >
                Ubicación y Contacto
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white">Salida y Contacto</h4>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" />
              <span>{COMPANY.departurePoint}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-teal-400" />
              <span>{COMPANY.phoneDisplay}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-teal-400" />
              <span>{COMPANY.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 px-4 py-5 text-center text-xs text-slate-500">
        © {CURRENT_YEAR} {COMPANY.name} · Costa de Pájaros,
        Puntarenas, Costa Rica.
      </div>
    </footer>
  );
}
