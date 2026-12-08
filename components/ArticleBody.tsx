import { parseBody, type Articulo } from "@/lib/lab";

/* Cuerpo del artículo a partir de los bloques de lib/lab.ts. */

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-medium text-white">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

export default function ArticleBody({ articulo, children }: { articulo: Articulo; children?: React.ReactNode }) {
  const blocks = parseBody(articulo.body);
  const mid = Math.ceil(blocks.length / 2);
  return (
    <div className="text-[17px] leading-[1.75] text-white/70">
      {blocks.map((b, i) => {
        const el =
          b.t === "h2" ? (
            <h2 key={i} id={b.id} className="font-display mt-14 scroll-mt-28 text-[clamp(1.4rem,2.2vw,1.7rem)] leading-[1.2] font-medium tracking-[-0.02em] text-white">
              {b.text}
            </h2>
          ) : b.t === "p" ? (
            <p key={i} className="mt-5">
              <Inline text={b.text} />
            </p>
          ) : b.t === "ul" ? (
            <ul key={i} className="mt-5 flex flex-col gap-2.5">
              {b.items.map((it) => (
                <li key={it} className="flex gap-3">
                  <span className="mt-[0.8em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  <span>
                    <Inline text={it} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <blockquote key={i} className="font-display my-9 border-l-2 border-white pl-6 text-[clamp(1.25rem,2vw,1.55rem)] leading-snug font-medium tracking-[-0.02em] text-white">
              “{b.text}”
            </blockquote>
          );
        /* Suscripción a mitad del artículo */
        return i === mid && children ? (
          <div key={i}>
            <div className="my-10">{children}</div>
            {el}
          </div>
        ) : (
          el
        );
      })}
    </div>
  );
}
