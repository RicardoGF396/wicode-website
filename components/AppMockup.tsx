/* Pantalla de un sistema wicode que asoma bajo el hero: "Pedidos · hoy" de
   una ferretería. Es estática y en español; sustituye al chat en inglés de la
   plantilla. Semilla del "caos → orden": el pedido que llega por WhatsApp
   entra al sistema con folio, estado y chofer. Los nombres son de muestra. */

function Avatar({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full text-[11px] font-medium ${className}`}
    >
      {children}
    </span>
  );
}

const NAV = [
  { label: "Pedidos", badge: "12" },
  { label: "Inventario" },
  { label: "Rutas", badge: "3" },
  { label: "Cotizaciones" },
  { label: "Reportes" },
];

const PEDIDOS: {
  folio: string;
  cliente: string;
  items: string;
  estado: "En ruta" | "Surtido" | "Pendiente" | "Entregado";
  chofer: string;
}[] = [
  { folio: "#1045", cliente: "Construrama San Juan", items: "18 art.", estado: "Pendiente", chofer: "—" },
  { folio: "#1044", cliente: "Casa Robles", items: "6 art.", estado: "Surtido", chofer: "Lupita" },
  { folio: "#1043", cliente: "Materiales del Norte", items: "32 art.", estado: "En ruta", chofer: "Memo" },
  { folio: "#1042", cliente: "Obra Lomas II", items: "11 art.", estado: "Entregado", chofer: "Memo" },
];

const ESTADO: Record<(typeof PEDIDOS)[number]["estado"], string> = {
  "En ruta": "bg-accent/15 text-accent",
  Surtido: "bg-[#8fd3a8]/15 text-[#8fd3a8]",
  Pendiente: "bg-white/[0.06] text-white/55",
  Entregado: "bg-white/[0.06] text-white/40",
};

export default function AppMockup() {
  return (
    <div className="relative w-full overflow-hidden rounded-t-[18px] border border-b-0 border-white/[0.06] bg-[#121211]">
      {/* barra de ventana */}
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[11px] tracking-wide text-white/35">
          ferreteria-luna · sistema wicode
        </span>
      </div>

      {/* En móvil la barra lateral se oculta: una sola columna para que el
          contenido ocupe todo el ancho (antes quedaba una franja vacía). */}
      <div className="grid grid-cols-1 text-left sm:grid-cols-[232px_1fr] lg:grid-cols-[232px_1fr_300px]">
        {/* ---- Menú lateral ---- */}
        <aside className="hidden flex-col gap-4 border-r border-white/[0.06] p-3 sm:flex">
          <div className="flex items-center justify-between rounded-lg px-1 py-1">
            <div className="flex items-center gap-2">
              <Avatar className="size-6 bg-white text-[#0c0c0d]">FL</Avatar>
              <span className="text-sm font-semibold">Ferretería Luna</span>
              <svg viewBox="0 0 24 24" className="size-3.5 text-white/40">
                <path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-2 ring-1 ring-white/[0.06]">
            <svg viewBox="0 0 24 24" className="size-4 text-white/40">
              <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="m20 20-3.2-3.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="text-sm text-white/40">Buscar</span>
            <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/40">⌘K</span>
          </div>

          <nav className="flex flex-col gap-0.5 text-sm">
            {NAV.map((item, i) => (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 ${
                  i === 0 ? "bg-white/[0.07] text-white" : "text-white/60 hover:bg-white/[0.04]"
                }`}
              >
                <span className="size-4 rounded-sm bg-white/15" />
                {item.label}
                {item.badge && <span className="ml-auto text-xs text-white/40">{item.badge}</span>}
              </a>
            ))}
          </nav>

          <div className="mt-1">
            <p className="px-2.5 pb-1 text-[11px] font-medium text-white/30 uppercase">Sucursales</p>
            {["Centro", "Norte", "Bodega"].map((c, i) => (
              <a
                key={c}
                href="#"
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm ${
                  i === 0 ? "text-white" : "text-white/55 hover:bg-white/[0.04]"
                }`}
              >
                <span className="size-1.5 rounded-full bg-accent/70" />
                {c}
              </a>
            ))}
          </div>
        </aside>

        {/* ---- Pedidos ---- */}
        <section className="flex min-w-0 flex-col">
          <header className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-semibold">Pedidos · hoy</p>
              <p className="truncate text-xs text-white/40">martes 2 de diciembre · sucursal Centro</p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="flex -space-x-2">
                <Avatar className="size-6 bg-accent/80 text-white ring-2 ring-[#0c0c0b]">M</Avatar>
                <Avatar className="size-6 bg-amber-400/80 text-[#0c0c0d] ring-2 ring-[#0c0c0b]">L</Avatar>
                <Avatar className="size-6 bg-rose-400/80 text-white ring-2 ring-[#0c0c0b]">R</Avatar>
              </div>
              {/* En móvil solo el ícono "+" para no partir el encabezado. */}
              <span className="grid size-6 place-items-center rounded-full bg-white text-xs font-medium text-[#0c0c0d] sm:block sm:size-auto sm:px-3 sm:py-1">
                <svg viewBox="0 0 24 24" className="size-3.5 sm:hidden" aria-hidden>
                  <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                </svg>
                <span className="max-sm:sr-only">Nuevo pedido</span>
              </span>
            </div>
          </header>

          {/* línea de estado tipo prompt */}
          <p className="border-b border-white/[0.06] px-4 py-2 font-mono text-[11.5px] text-white/45">
            <span className="text-accent">›</span> 12 pedidos · 3 en ruta · 0 recapturas · inventario al día
          </p>

          <div className="p-4">
            <div className="grid grid-cols-[3.2rem_1fr_5rem_3.6rem] items-center px-2 text-[11px] text-white/35">
              <span>Folio</span>
              <span>Cliente</span>
              <span>Estado</span>
              <span>Chofer</span>
            </div>
            <div className="mt-2 flex flex-col gap-1.5">
              {PEDIDOS.map((p) => (
                <div
                  key={p.folio}
                  className="grid grid-cols-[3.2rem_1fr_5rem_3.6rem] items-center rounded-xl bg-white/[0.035] px-2 py-2 text-[13px]"
                >
                  <span className="font-mono text-[12px] text-white/50">{p.folio}</span>
                  <span className="truncate text-white/80">{p.cliente}</span>
                  <span className={`w-fit rounded-md px-1.5 py-0.5 text-[11px] font-medium ${ESTADO[p.estado]}`}>
                    {p.estado}
                  </span>
                  <span className="text-white/55">{p.chofer}</span>
                </div>
              ))}
            </div>

            {/* pedido que entra desde WhatsApp */}
            <div className="mt-3 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
              <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[#17382a] text-[#8fd3a8]">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12Z" />
                </svg>
              </span>
              <div className="min-w-0 text-[13px]">
                <p className="text-white/80">
                  <span className="font-medium">Construrama San Juan</span>
                  <span className="text-white/40"> por WhatsApp · 9:41</span>
                </p>
                <p className="mt-0.5 truncate text-white/55">“Oye, ¿tienen 12 cajas del A-104? Es para hoy”</p>
                <p className="mt-1 font-mono text-[11.5px] text-accent">✓ capturado como pedido #1045 · stock confirmado</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Panel de detalle ---- */}
        <aside className="hidden flex-col gap-5 border-l border-white/[0.06] p-4 lg:flex">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Hoy</p>
            <span className="font-mono text-[11px] text-white/35">sync · hace 2 min</span>
          </div>
          <div className="flex flex-col gap-2">
            {[
              ["Entregas a tiempo", "96%"],
              ["Cuentas por cobrar", "$84,500"],
              ["Stock crítico", "3 SKU"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                <span className="text-sm text-white/60">{k}</span>
                <span className="font-mono text-sm text-white/90 tabular-nums">{v}</span>
              </div>
            ))}
          </div>
          <div>
            <p className="text-[11px] font-medium text-white/30 uppercase">Ruta 2 · Memo</p>
            <ol className="mt-2 flex flex-col gap-1.5 text-sm">
              {[
                ["Materiales del Norte", "en camino"],
                ["Casa Robles", "siguiente"],
                ["Obra Lomas II", "entregado"],
              ].map(([n, s], i) => (
                <li key={n} className="flex items-center gap-2.5">
                  <span className={`size-1.5 rounded-full ${i === 0 ? "bg-accent" : i === 2 ? "bg-white/25" : "bg-white/50"}`} />
                  <span className="truncate text-white/70">{n}</span>
                  <span className="ml-auto text-xs text-white/35">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
