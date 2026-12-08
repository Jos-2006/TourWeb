import { ChevronDown, Clock } from 'lucide-react';
import { useState } from 'react';
import type { ItineraryStep } from '../../data/tours';

interface ItineraryAccordionProps {
  steps: ItineraryStep[];
}

export function ItineraryAccordion({ steps }: ItineraryAccordionProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const allOpen = openIndices.length === steps.length;

  function toggleIndex(index: number) {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  }

  function toggleAll() {
    setOpenIndices(allOpen ? [] : steps.map((_, i) => i));
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Recorrido paso a paso ({steps.length} momentos clave)
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="text-xs font-semibold text-teal-700 underline-offset-2 hover:underline"
        >
          {allOpen ? 'Colapsar todo' : 'Expandir todo'}
        </button>
      </div>

      <div className="space-y-3">
        {steps.map((step, index) => {
          const isOpen = openIndices.includes(index);
          return (
            <div
              key={`${step.time}-${step.title}`}
              className="overflow-hidden rounded-xl border border-stone-200 bg-white"
            >
              <button
                type="button"
                onClick={() => toggleIndex(index)}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition hover:bg-stone-50"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-800">
                    <Clock className="h-3.5 w-3.5" />
                    {step.time}
                  </span>
                  <span className="font-semibold text-slate-900">
                    {step.title}
                  </span>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-stone-100 bg-stone-50/50 px-4 py-3 text-sm leading-relaxed text-slate-600">
                  <p>{step.description}</p>
                  {step.highlight && (
                    <span className="mt-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                      {step.highlight}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
