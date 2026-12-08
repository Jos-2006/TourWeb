import { Compass, Layers, LayoutList, Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { COMPANY } from '../../data/company';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isSinglePage = location.pathname === '/single-page';

  const multiPageLinks = [
    { label: 'Inicio', to: '/' },
    { label: 'Toures', to: '/toures' },
    { label: 'Nosotros', to: '/nosotros' },
    { label: 'Contacto', to: '/contacto' },
  ];

  const singlePageLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Toures', href: '#toures' },
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Preguntas', href: '#preguntas' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      {/* Top utility strip */}
      <div className="bg-teal-950 px-4 py-1.5 text-xs text-teal-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <span className="truncate">{COMPANY.locationShort}</span>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">{COMPANY.hours}</span>
            <a
              href={`tel:${COMPANY.whatsappNumber}`}
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:underline"
            >
              <Phone className="h-3 w-3" />
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          to={isSinglePage ? '/single-page' : '/'}
          className="flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
            <Compass className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-lg font-bold text-slate-900">
              {COMPANY.name}
            </span>
            <span className="block text-[11px] font-medium tracking-wide text-teal-700 uppercase">
              Golfo de Nicoya
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {isSinglePage
            ? singlePageLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-700 transition hover:text-teal-700"
                >
                  {item.label}
                </a>
              ))
            : multiPageLinks.map((item) => {
                const active =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`text-sm font-medium transition ${
                      active
                        ? 'font-semibold text-teal-700'
                        : 'text-slate-700 hover:text-teal-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
        </nav>

        {/* Mode Switcher (Multi-Page vs Single Page) + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-xl border border-stone-200 bg-stone-100 p-1 text-xs font-semibold"
            title="Cambiar entre arquitectura Multi-Page y Single Page"
          >
            <Link
              to="/"
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition ${
                !isSinglePage
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Multi-Page</span>
            </Link>
            <Link
              to="/single-page"
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition ${
                isSinglePage
                  ? 'bg-white text-teal-800 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Single Page</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Abrir menú"
            className="rounded-xl border border-stone-200 p-2 text-slate-700 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {isSinglePage
              ? singlePageLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-stone-100"
                  >
                    {item.label}
                  </a>
                ))
              : multiPageLinks.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 hover:bg-stone-100"
                  >
                    {item.label}
                  </Link>
                ))}
          </nav>
        </div>
      )}
    </header>
  );
}
