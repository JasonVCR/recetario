

/**
 * Enlace de compra de Hotmart: el mismo destino y la misma etiqueta
 * ("Quiero mis 330 recetas") en todos los llamados a la acción de la página.
 */
const CHECKOUT_URL = 'https://go.hotmart.com/J108512137V';

const CTA_LABEL = 'Quiero mis 330 recetas';

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="bg-bg px-5 pt-10 pb-14 sm:px-8 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="flex w-full flex-col lg:col-start-1 lg:row-start-1">
          <h1
            id="hero-title"
            className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-text sm:text-5xl lg:text-6xl"
          >
            330 recetas para tu airfryer: ya no tienes que adivinar qué cocinar
          </h1>

          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-muted sm:text-lg">
            Pago único de $9,90. Acceso inmediato por e-mail. Cada receta con tiempo y temperatura exactos.
          </p>

          <div className="mt-8">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[56px] w-full items-center justify-center rounded-lg bg-primary px-8 text-center text-lg font-semibold text-primary-ink transition-colors duration-200 ease-out hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-bg motion-safe:active:scale-[0.99] sm:w-auto"
            >
              {CTA_LABEL}
            </a>

            <p className="mt-3 text-sm text-muted">
              Pago único · Acceso inmediato · Garantía de 30 días
            </p>
          </div>
        </div>
        {/* Imagen de referencia del producto proporcionada para el mockup. */}
        <div className="flex w-full justify-center lg:col-start-2 lg:row-start-1 lg:justify-end">
          <img
            src="https://fzfncffjekempswnjilr.supabase.co/storage/v1/object/public/cosmos-code-sites/_assets/aURK1U2NQnb2PyyDAxDHja3TfHt2/94dc1638-ba18-4acc-9e9e-65b95e05e177/3b52a30d6ff8c62d7b3d8e1441a1658fffb5d1379fba54ac597d2442c5e94bb5.jpg"
            alt="Mockup de 330 recetas para freidora de aire en libro, tablet y celular junto a una airfryer"
            width={1247}
            height={1247}
            className="block h-auto w-full max-w-[520px] rounded-xl object-cover shadow-2"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
        </div>
      </div>
    </section>
  );
}
