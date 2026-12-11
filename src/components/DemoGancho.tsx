import { Flame, Thermometer, Timer } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ConversionRule {
  icon: LucideIcon;
  label: string;
}

const RULES: ConversionRule[] = [
  { icon: Thermometer, label: 'Baja 20 °C la temperatura' },
  { icon: Timer, label: 'Reduce el tiempo 20 %' },
  { icon: Flame, label: 'Precalienta 3 minutos' },
];

export default function DemoGancho() {
  return (
    <section id="demo" className="bg-bg px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-text sm:text-4xl">
          El truco que ya está incluido
        </h2>

        <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted">
          Convierte cualquier receta de horno a tu airfryer en segundos: baja 20°C, reduce el tiempo 20%, precalienta 3
          minutos.
        </p>

        <div className="mt-8 rounded-lg border border-border bg-surface p-5 shadow-1 sm:mt-10 sm:p-6">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {RULES.map((rule, index) => {
              const Icon = rule.icon;
              return (
                <li
                  key={rule.label}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface-2 p-4 transition-colors duration-200 motion-safe:hover:border-primary/50"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-ink"
                  >
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>

                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-primary">Paso {index + 1}</span>
                    <span className="mt-0.5 block text-base font-medium leading-snug text-text">{rule.label}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
