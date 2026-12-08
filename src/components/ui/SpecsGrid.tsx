import { Anchor, Calendar, Clock, Gauge, Shield, Users } from 'lucide-react';
import type { Tour } from '../../data/tours';

interface SpecsGridProps {
  tour: Tour;
}

export function SpecsGrid({ tour }: SpecsGridProps) {
  const specs = [
    { icon: Clock, label: 'Duración', value: tour.duration },
    { icon: Calendar, label: 'Horario', value: tour.schedule },
    { icon: Anchor, label: 'Punto de salida', value: tour.departure },
    { icon: Users, label: 'Tamaño de grupo', value: tour.groupSize },
    { icon: Gauge, label: 'Nivel físico', value: tour.difficulty },
    { icon: Shield, label: 'Edad mínima', value: tour.minAge },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {specs.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="rounded-xl border border-stone-200 bg-white p-3.5"
        >
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Icon className="h-4 w-4 text-teal-700" />
            <span>{label}</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
        </div>
      ))}
    </div>
  );
}
