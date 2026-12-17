import { useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

import { PagePreview, type Tint } from "./ui-bits";

type Page = { name: string; tint: Tint };

const ROWS: { label: string; variant: "site" | "tall"; pages: Page[] }[] = [
  {
    label: "Websites",
    variant: "site",
    pages: [
      { name: "Coaching", tint: "lavender" },
      { name: "Home Services", tint: "sky" },
      { name: "Health & Wellness", tint: "mint" },
      { name: "Beauty", tint: "rose" },
      { name: "Real Estate", tint: "sand" },
      { name: "Professional Services", tint: "slate" },
    ],
  },
  {
    label: "Sales pages & VSLs",
    variant: "tall",
    pages: [
      { name: "Course", tint: "lavender" },
      { name: "Coaching Offer", tint: "mint" },
      { name: "Product Launch", tint: "sand" },
      { name: "Webinar", tint: "sky" },
      { name: "Free Training", tint: "rose" },
    ],
  },
  {
    label: "Lead & booking pages",
    variant: "site",
    pages: [
      { name: "Freebie", tint: "mint" },
      { name: "Waitlist", tint: "lavender" },
      { name: "Consult Booking", tint: "sky" },
      { name: "Quote Request", tint: "slate" },
      { name: "Event", tint: "rose" },
    ],
  },
];

function GalleryRow({ row }: { row: (typeof ROWS)[number] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const tall = row.variant === "tall";

  return (
    <div className="border-t border-border/80 pt-6">
      <div className="mb-4 flex items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-3">
          <span className="mono-label text-[10.5px] text-ink/70">{row.label}</span>
          <span className="rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            {row.pages.length} pages
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="#how-it-works"
            className="hidden text-[12px] font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-ink sm:inline"
          >
            How it works
          </a>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scroller.current?.scrollBy({ left: -360, behavior: "smooth" })}
              aria-label={`Scroll ${row.label} left`}
              className="grid size-8 cursor-pointer place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-secondary"
            >
              <ArrowLeft className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scroller.current?.scrollBy({ left: 360, behavior: "smooth" })}
              aria-label={`Scroll ${row.label} right`}
              className="grid size-8 cursor-pointer place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-secondary"
            >
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="fade-x -mx-1">
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2"
        >
          {row.pages.map((page) => (
            <article
              key={page.name}
              className={`group relative shrink-0 snap-start ${tall ? "w-[186px] sm:w-[204px]" : "w-[286px] sm:w-[336px]"}`}
            >
              <div className="soft-card relative overflow-hidden rounded-[20px] bg-card p-1.5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-ink/10">
                <div className={tall ? "h-[330px] overflow-hidden rounded-[14px]" : ""}>
                  <PagePreview tint={page.tint} variant={row.variant} />
                </div>

                <div className="pointer-events-none absolute inset-1.5 flex flex-col justify-between rounded-[14px] bg-ink/0 p-3 opacity-0 transition-all duration-300 group-hover:bg-ink/45 group-hover:opacity-100">
                  <span className="mono-label self-end rounded-full bg-card px-2 py-1 text-[8px] text-ink">
                    {row.label}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-ink-foreground/25 bg-ink-foreground/10 px-3 py-1.5 text-[11px] font-medium text-ink-foreground backdrop-blur-sm">
                      Preview
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-card px-3 py-1.5 text-[11px] font-semibold text-ink">
                      Use this page
                      <ArrowUpRight className="size-3" />
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="text-[12.5px] font-semibold text-ink">{page.name}</span>
                <span className="mono-label text-[8.5px] text-muted-foreground">
                  {tall ? "VSL" : "Page"}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PageLibrary() {
  return (
    <section id="library" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mb-10 max-w-2xl">
        <span className="mono-label text-[10px] text-primary">The page library</span>
        <h2 className="display-tight mt-3 text-[clamp(1.9rem,4vw,3rem)] text-balance text-ink">
          Every page you'll ever need, ready to launch.
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Pick a page. Tell the AI what to change. Launch.
        </p>
      </div>

      <div className="space-y-8">
        {ROWS.map((row) => (
          <GalleryRow key={row.label} row={row} />
        ))}
      </div>
    </section>
  );
}
