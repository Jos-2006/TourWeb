import { Anchor, ArrowRight, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../data/company';

export function AboutPage() {
  return (
    <div>
      <section className="bg-teal-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-bold tracking-wider text-amber-300 uppercase">
            Nuestra historia
          </span>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl font-bold sm:text-5xl">
            Nacimos frente al mar en Costa de Pájaros
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-teal-100">
            Desde {COMPANY.foundedYear}, compartimos la riqueza natural,
            histórica y cultural del Golfo de Nicoya con viajeros nacionales e
            internacionales que buscan experiencias reales lejos del turismo
            masivo.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80"
            alt="Navegación en el Golfo de Nicoya"
            className="h-80 w-full object-cover sm:h-96"
          />
        </div>
        <div className="space-y-4">
          <h2 className="font-serif text-3xl font-bold text-slate-900">
            Operación local, segura y familiar
          </h2>
          <p className="leading-relaxed text-slate-600">
            Costa de Pájaros es una comunidad pesquera y costera privilegiada en
            Manzanillo de Puntarenas. Nuestra ubicación estratégica nos permite
            llegar en pocos minutos a los manglares de anidación, Isla Chira,
            Isla San Lucas e Isla Tortuga.
          </p>
          <p className="leading-relaxed text-slate-600">
            Cada recorrido contribuye directamente con la economía local:
            trabajamos con capitanes de la zona, guías naturalistas y cocineras
            tradicionales que preparan nuestros almuerzos con producto fresco
            del golfo.
          </p>
          <div className="pt-2">
            <Link
              to="/toures"
              className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-800"
            >
              Ver nuestros toures
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-stone-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-serif text-3xl font-bold text-slate-900">
            Nuestros pilares de servicio
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 p-6">
              <ShieldCheck className="h-7 w-7 text-teal-700" />
              <h3 className="mt-4 font-serif text-xl font-bold text-slate-900">
                Seguridad ante todo
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Embarcaciones con póliza INS vigente, chalecos certificados para
                niños y adultos, radio marina y botiquín completo.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 p-6">
              <Leaf className="h-7 w-7 text-teal-700" />
              <h3 className="mt-4 font-serif text-xl font-bold text-slate-900">
                Respeto al ecosistema
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Mantenemos distancias responsables con delfines y aves marinas,
                evitamos plásticos de un solo uso y apoyamos el cuidado del
                manglar.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 p-6">
              <HeartHandshake className="h-7 w-7 text-teal-700" />
              <h3 className="mt-4 font-serif text-xl font-bold text-slate-900">
                Trato humano
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Grupos reducidos para que disfrutes sin prisas, resuelvas todas
                tus dudas y vivas la calidez de Puntarenas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-stone-100 p-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <Anchor className="h-6 w-6 text-teal-700" />
            <p className="text-sm font-medium text-slate-800">
              Punto de embarque: <strong>{COMPANY.departurePoint}</strong>
            </p>
          </div>
          <Link
            to="/contacto"
            className="text-sm font-semibold text-teal-700 hover:underline"
          >
            Ver indicaciones →
          </Link>
        </div>
      </section>
    </div>
  );
}
