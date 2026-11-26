/* Recreación estática del panel estilo workspace que asoma bajo el hero */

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

export default function AppMockup() {
  return (
    <div className="relative w-full overflow-hidden rounded-[18px] border border-white/[0.06] bg-[#121211]">
      {/* window chrome */}
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
      </div>

      <div className="grid grid-cols-[232px_1fr] text-left lg:grid-cols-[232px_1fr_300px]">
        {/* ---- Sidebar ---- */}
        <aside className="hidden flex-col gap-4 border-r border-white/[0.06] p-3 sm:flex">
          <div className="flex items-center justify-between rounded-lg px-1 py-1">
            <div className="flex items-center gap-2">
              <Avatar className="size-6 bg-white text-[#0c0c0d]">H</Avatar>
              <span className="text-sm font-semibold">Halden</span>
              <svg viewBox="0 0 24 24" className="size-3.5 text-white/40">
                <path
                  d="M7 10l5 5 5-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <svg viewBox="0 0 24 24" className="size-4 text-white/40">
              <path
                d="M12 20h9M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-white/[0.04] px-2.5 py-2 ring-1 ring-white/[0.06]">
            <svg viewBox="0 0 24 24" className="size-4 text-white/40">
              <circle
                cx="11"
                cy="11"
                r="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="m20 20-3.2-3.2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-sm text-white/40">Search</span>
            <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/40">
              ⌘K
            </span>
          </div>

          <nav className="flex flex-col gap-0.5 text-sm">
            {[
              { label: "Inbox", badge: "4" },
              { label: "Threads" },
              { label: "Mentions", badge: "2" },
              { label: "Drafts" },
            ].map((item, i) => (
              <a
                key={item.label}
                href="#"
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 ${
                  i === 0
                    ? "bg-white/[0.07] text-white"
                    : "text-white/60 hover:bg-white/[0.04]"
                }`}
              >
                <span className="size-4 rounded-sm bg-white/15" />
                {item.label}
                {item.badge && (
                  <span className="ml-auto text-xs text-white/40">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>

          <div className="mt-1">
            <p className="px-2.5 pb-1 text-[11px] font-medium tracking-wide text-white/30 uppercase">
              Channels
            </p>
            {["launch-plan", "design", "general", "random"].map((c, i) => (
              <a
                key={c}
                href="#"
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm ${
                  i === 0 ? "text-white" : "text-white/55 hover:bg-white/[0.04]"
                }`}
              >
                <span className="text-white/30">#</span>
                {c}
              </a>
            ))}
          </div>
        </aside>

        {/* ---- Main channel ---- */}
        <section className="flex flex-col">
          <header className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
            <span className="text-lg leading-none text-white/35">#</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold">launch-plan</p>
              <p className="truncate text-xs text-white/40">
                Spring release planning
              </p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="flex -space-x-2">
                <Avatar className="size-6 bg-rose-400/80 text-white ring-2 ring-[#0c0c0b]">
                  M
                </Avatar>
                <Avatar className="size-6 bg-amber-400/80 text-[#0c0c0d] ring-2 ring-[#0c0c0b]">
                  J
                </Avatar>
                <Avatar className="size-6 bg-accent/80 text-white ring-2 ring-[#0c0c0b]">
                  R
                </Avatar>
              </div>
              <span className="text-xs text-white/40">12</span>
              <svg viewBox="0 0 24 24" className="size-4 text-white/35">
                <path
                  d="M4 13v-1a8 8 0 0 1 16 0v1M4 13a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2Zm16 0a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-white/35">···</span>
            </div>
          </header>

          <div className="flex flex-col gap-4 p-4">
            <div className="flex gap-3">
              <Avatar className="size-9 shrink-0 bg-gradient-to-br from-rose-400 to-rose-600 text-white">
                MA
              </Avatar>
              <div className="min-w-0">
                <p className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold">Maya Alvarez</span>
                  <span className="text-xs text-white/35">9:41</span>
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-white/75">
                  Pricing page copy is ready for review. I kept the three plan
                  names and rewrote the comparison table.
                </p>
                <div className="mt-2 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                  <span className="grid size-9 place-items-center rounded-lg bg-accent/15 text-accent">
                    <svg viewBox="0 0 24 24" className="size-4.5">
                      <path
                        d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M14 3v5h5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-medium">Pricing page v4</p>
                    <p className="text-xs text-white/40">Doc · edited 9:38</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Avatar className="size-9 shrink-0 bg-gradient-to-br from-sky-400 to-indigo-600 text-white">
                DK
              </Avatar>
              <div className="min-w-0">
                <p className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold">Dan Kerr</span>
                  <span className="text-xs text-white/35">9:44</span>
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-white/75">
                  Looks great. Let&apos;s lock the names and ship the page today.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Details panel ---- */}
        <aside className="hidden flex-col gap-5 border-l border-white/[0.06] p-4 lg:flex">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Details</p>
            <svg viewBox="0 0 24 24" className="size-4 text-white/35">
              <rect
                x="3"
                y="4"
                width="18"
                height="16"
                rx="2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path d="M15 4v16" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-wide text-white/30 uppercase">
              About
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-white/60">
              Planning, owners and status for the spring release.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-wide text-white/30 uppercase">
              Pinned
            </p>
            <div className="mt-2 flex flex-col gap-2">
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-sm text-white/65">
                Launch checklist
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-sm text-white/65">
                Owners & dates
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
