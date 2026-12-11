/**
 * Sección "Garantía".
 * Muestra el texto de la garantía de 30 días con el correo de soporte proporcionado.
 */
export default function Garantia() {
  return (
    <section
      aria-labelledby="garantia-titulo"
      className="px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-lg border border-border bg-surface p-6 shadow-1 sm:p-8">
          <h2
            id="garantia-titulo"
            className="mt-5 font-display text-2xl font-semibold leading-tight text-text sm:text-3xl"
          >
            Garantía de 30 días
          </h2>

          <p className="mt-4 max-w-[60ch] break-words text-base leading-relaxed text-muted">
            Si no te sirve, escribe a{' '}
            <a
              href="mailto:aarongonzalo2206@gmail.com"
              className="break-all font-medium text-text underline decoration-border underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              aarongonzalo2206@gmail.com
            </a>{' '}
            dentro de los 30 días y te devolvemos tu dinero.
          </p>
        </div>
      </div>
    </section>
  );
}
