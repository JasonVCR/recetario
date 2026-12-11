const CHECKOUT_URL = 'https://go.hotmart.com/J108512137V'

/**
 * Cierre de la página: título, botón de compra y microcopy.
 * El botón siempre abre el checkout en una pestaña nueva.
 */
export default function CtaFinal() {
  return (
    <section
      aria-labelledby="cta-final-titulo"
      className="bg-bg px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-8 text-center">
        <h2
          id="cta-final-titulo"
          className="text-pretty font-display text-3xl font-bold leading-tight tracking-tight text-text sm:text-4xl"
        >
          330 recetas te están esperando
        </h2>

        <div className="flex w-full flex-col items-center gap-4">
          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quiero mis 330 recetas (abre en una pestaña nueva)"
            className="inline-flex min-h-[56px] w-full max-w-md items-center justify-center rounded-lg bg-primary px-8 text-lg font-semibold text-primary-ink shadow-1 transition-transform duration-200 ease-out motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg sm:w-auto"
          >
            Quiero mis 330 recetas
          </a>

          <p className="text-sm leading-relaxed text-muted sm:text-base">
            Pago único de $9,90 · Acceso inmediato · Garantía de 30 días
          </p>
        </div>

      </div>
    </section>
  )
}
