import { ArrowUpRight } from "lucide-react";

const CLIENTS = [
  { name: "Northwind", style: "font-display font-extrabold tracking-tight" },
  { name: "HALCYON", style: "font-mono text-[13px] tracking-[0.28em]" },
  { name: "Verdant", style: "font-display font-bold tracking-tight italic" },
  { name: "Atlas Legal", style: "font-display font-semibold tracking-tight" },
  { name: "MARROW & CO", style: "font-mono text-[12px] tracking-[0.2em]" },
  { name: "Fieldnote", style: "font-display font-extrabold tracking-[-0.04em]" },
  { name: "brightline", style: "font-sans font-medium tracking-tight" },
  { name: "SABLE", style: "font-display font-extrabold tracking-[0.12em]" },
  { name: "Kite Dental", style: "font-display font-semibold tracking-tight" },
  { name: "loam.", style: "font-display font-extrabold tracking-tight" },
];

export function LogoGrid() {
  return (
    <section aria-label="Clients" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
        <span className="mono-label text-[10px] text-muted-foreground">Selected builds</span>
        <span className="text-[12px] text-muted-foreground">
          Placeholder clients — real builds land here as they launch.
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {CLIENTS.map((client) => (
          <a
            key={client.name}
            href="#gallery"
            className="group relative flex h-24 items-center justify-center rounded-2xl border border-border bg-card px-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/15 soft-card"
          >
            <span
              className={`text-[15px] text-ink/75 transition-colors group-hover:text-ink ${client.style}`}
            >
              {client.name}
            </span>
            <span className="mono-label absolute bottom-2.5 right-3 flex items-center gap-1 text-[8px] text-muted-foreground/70 transition-colors group-hover:text-primary">
              View build
              <ArrowUpRight className="size-2.5" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
