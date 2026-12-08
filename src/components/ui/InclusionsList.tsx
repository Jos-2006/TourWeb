import { Backpack, CheckCircle2, XCircle } from 'lucide-react';

interface InclusionsListProps {
  included: string[];
  excluded: string[];
  whatToBring: string[];
}

export function InclusionsList({
  included,
  excluded,
  whatToBring,
}: InclusionsListProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
        <h4 className="flex items-center gap-2 font-semibold text-emerald-950">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          Qué incluye
        </h4>
        <ul className="mt-3 space-y-2 text-sm text-slate-700">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <h4 className="flex items-center gap-2 font-semibold text-slate-900">
            <XCircle className="h-5 w-5 text-rose-500" />
            No incluye
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {excluded.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
          <h4 className="flex items-center gap-2 font-semibold text-amber-950">
            <Backpack className="h-5 w-5 text-amber-600" />
            Qué llevar
          </h4>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
            {whatToBring.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
