import { ArrowRight } from 'lucide-react'

/**
 * Sección "Oferta": qué incluye el producto y el precio indicado.
 * El enlace de compra es el mismo que el del hero (Hotmart, pestaña nueva).
 */
const CHECKOUT_URL = 'https://go.hotmart.com/J108512137V'

/** Etiqueta única del CTA de compra, idéntica en toda la página. */
const CTA_LABEL = 'Quiero mis 330 recetas'

export default function Oferta() {
  return (
    <section
      id="oferta"
      aria-labelledby="oferta-titulo"
      className="px-5 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto w-full max-w-xl">
        <div className="rounded-lg border border-border bg-surface p-6 shadow-1 sm:p-8">
          <h2
            id="oferta-titulo"
            className="font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl"
          >
            Qué incluye
          </h2>

          <p className="mt-4 text-base leading-relaxed text-text">
            330 recetas listas para tu airfryer, con tiempo y temperatura exactos, más la
            tabla de conversión de horno a airfryer. Pago único de $9,90. Sin mensualidad.
          </p>

          <div className="mt-6 rounded-lg border border-border bg-surface-2 p-5">
            <h3 className="font-display text-xl font-semibold leading-tight text-text">Además, incluye 6 bonos</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">
              6 bonos incluidos junto con las 330 recetas y la tabla de conversión.
            </p>
            <ul className="mt-4 space-y-3" aria-label="Seis bonos incluidos">
            {[
              'Bono 1: Manual de limpieza de la Airfryer',
              'Bono 2: Recetas en el microondas',
              'Bono 3: Plan de comidas de 8 días',
              'Bono 4: Tabla de tiempos y temperaturas',
              'Bono 5: 100 recetas mediterráneas en la Airfryer',
              'Bono 6: Mini guía de postres fit',
            ].map((bonus) => (
              <li key={bonus} className="rounded-lg bg-surface px-4 py-3 text-base leading-relaxed text-text">
                {bonus}
              </li>
            ))}
            </ul>
          </div>

          {/* Ancla visual del precio: superficie anidada (surface-2) dentro de la tarjeta */}
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 text-center text-lg font-bold text-primary-ink transition-transform duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0"
          >
            {CTA_LABEL}
            <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
          </a>

        </div>
      </div>
    </section>
  )
}
