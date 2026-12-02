import SubNav from "./SubNav";
import { Container, Pending } from "./ui";

/* Páginas legales maquetadas. El texto definitivo lo manda Marketing; mientras,
   cada apartado queda marcado como pendiente para que no se publique vacío. */
export default function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { h: string; p: string }[];
}) {
  return (
    <main className="min-h-svh">
      <SubNav />
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-[720px]">
          <p className="font-mono text-xs tracking-[0.18em] text-white/40 uppercase">legal · última actualización {updated}</p>
          <h1 className="font-display mt-4 text-[clamp(2rem,4.4vw,3.2rem)] leading-[1.05] font-medium tracking-[-0.035em]">
            {title}
          </h1>
          <div className="mt-4">
            <Pending>texto legal pendiente de Marketing</Pending>
          </div>
          <div className="mt-10 flex flex-col gap-8">
            {sections.map((s, i) => (
              <section key={s.h}>
                <h2 className="text-lg font-medium">
                  <span className="mr-2 font-mono text-sm text-white/35">{String(i + 1).padStart(2, "0")}</span>
                  {s.h}
                </h2>
                <p className="mt-2 leading-relaxed text-white/60">{s.p}</p>
              </section>
            ))}
          </div>
          <p className="mt-12 text-sm text-white/40">
            Responsable: Desarrolladora JHJ, S.A.P.I. de C.V. · León, Gto. · admin@wicode.com.mx
          </p>
        </div>
      </Container>
    </main>
  );
}
