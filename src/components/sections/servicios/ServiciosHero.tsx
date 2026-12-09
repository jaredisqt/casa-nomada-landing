/**
 * Hero de Servicios: portada tipográfica a sangre, sin foto ni índice.
 * "SISTEMAS … QUE / ELE————VAN / MARCAS." llena el ancho como el póster
 * "UNFOR——GETTABLE" del moodboard; la raya es el conector de C——N.
 *
 * Al hacer scroll el hero se queda fijo y el contenido sube encima como una
 * hoja, mientras la portada se hunde (ver .svc-after / .svc-hero en globals.css).
 */
export default function ServiciosHero() {
  return (
    <section id="servicios-hero" className="svc-hero relative w-full">
      <div className="svc-hero-inner mx-auto max-w-[96rem] px-4 sm:px-6 lg:px-10">
        <h1 aria-label="Sistemas que elevan marcas." className="svc-hero-title font-awesome-tall uppercase">
          <span aria-hidden="true" className="svc-hero-line svc-hero-line--split" data-row="1">
            <Word>Sistemas</Word>
            <Word>que</Word>
          </span>
          <span aria-hidden="true" className="svc-hero-line" data-row="2">
            <Word>ele</Word>
            <span className="svc-rule" />
            <Word>van</Word>
          </span>
          <span aria-hidden="true" className="svc-hero-line svc-hero-line--last" data-row="3">
            <Word>marcas.</Word>
          </span>
        </h1>

        <p className="svc-hero-lede text-pretty">
          Estrategia, identidad, contenido, pauta y web bajo una sola dirección creativa, para
          marcas de hospitalidad y comercio premium.
        </p>
      </div>
    </section>
  );
}

/** Palabra del titular: el marco recorta, el interior sube en la entrada. */
function Word({ children }: { children: string }) {
  return (
    <span className="svc-hero-word">
      <span>{children}</span>
    </span>
  );
}
