const pasos = [
  {
    numero: '1',
    texto:
      'Pagas una vez y recibes las 330 recetas por e-mail al instante.',
  },
  {
    numero: '2',
    texto:
      'Eliges la que quieras cocinar hoy: tiempo y temperatura ya calculados.',
  },
  {
    numero: '3',
    texto:
      'Sigues los pasos y tienes la comida lista, sin adivinar nada.',
  },
];

export default function ComoFunciona() {
  return (
    <section
      aria-labelledby="como-funciona-titulo"
      className="border-t border-border bg-bg"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <h2
            id="como-funciona-titulo"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-text md:text-4xl"
          >
            Cómo funciona en 3 pasos
          </h2>
        </div>

        <ol className="mt-10 divide-y divide-border border-y border-border md:mt-14">
          {pasos.map((paso) => (
            <li
              key={paso.numero}
              className="flex items-start gap-4 py-6 md:items-center md:gap-8 md:py-8"
            >
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-md bg-surface-2 font-display text-lg font-semibold text-muted md:size-12 md:text-xl"
              >
                {paso.numero}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-muted">
                  Paso {paso.numero}
                </p>
                <p className="mt-1 text-base leading-relaxed text-text md:max-w-3xl md:text-lg">
                  {paso.texto}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}