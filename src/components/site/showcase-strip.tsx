import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { PagePreview, type Tint } from "./ui-bits";

const PREVIEWS: { tint: Tint; name: string; kind: string }[] = [
  { tint: "lavender", name: "Coaching", kind: "Website" },
  { tint: "mint", name: "Health & Wellness", kind: "Website" },
  { tint: "sand", name: "Course Offer", kind: "Sales page" },
  { tint: "sky", name: "Home Services", kind: "Website" },
  { tint: "rose", name: "Beauty Studio", kind: "Website" },
  { tint: "slate", name: "Consult Booking", kind: "Booking page" },
];

export function ShowcaseStrip() {
  const scroller = useRef<HTMLDivElement>(null);

  const nudge = (direction: 1 | -1) => {
    scroller.current?.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section aria-label="Recent page builds" className="relative -mt-2 pb-14 sm:pb-20">
      <div className="fade-x overflow-hidden py-8">
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-8 pb-6 [transform:rotate(-2deg)_scale(1.03)]"
        >
          {PREVIEWS.map((preview) => (
            <figure
              key={preview.name}
              className="w-[268px] shrink-0 snap-start sm:w-[320px]"
            >
              <div className="soft-card-lg rounded-[20px] bg-card p-1.5">
                <PagePreview tint={preview.tint} />
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-1">
                <span className="text-[12.5px] font-semibold text-ink">{preview.name}</span>
                <span className="mono-label text-[9px] text-muted-foreground">{preview.kind}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <p className="mono-label text-[10px] text-muted-foreground">
          Built this month · 6 of 148
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Scroll previews left"
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-secondary"
          >
            <ArrowLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Scroll previews right"
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:bg-secondary"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
