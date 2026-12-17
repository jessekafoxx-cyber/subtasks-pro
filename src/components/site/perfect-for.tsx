import { Check } from "lucide-react";

import { SectionHeading } from "./ui-bits";

const POINTS = [
  "You run a local business and need a site that brings in calls",
  "You need a website but don't want to pay $3,000+",
  "You launch offers, promos or events and need new pages often",
  "You want enquiries going straight to your inbox or phone",
  "You'd rather describe what you want than learn a website builder",
  "Your current site is a template you've been meaning to fix",
];

export function PerfectFor() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="grid gap-8 rounded-[26px] border border-border bg-card p-7 soft-card sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="mono-label text-[10px] text-primary">Fit check</span>
          <SectionHeading className="mt-3 text-[clamp(1.6rem,3vw,2.2rem)]">
            This is perfect for you if:
          </SectionHeading>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {POINTS.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface-2/70 px-4 py-3.5 text-[13px] leading-snug text-ink"
            >
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal text-primary-foreground">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
