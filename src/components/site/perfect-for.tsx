import { Check } from "lucide-react";

import { SectionHeading } from "./ui-bits";

const POINTS: { title: string; detail: string }[] = [
  {
    title: "You're running ads",
    detail:
      "You need a lead page that turns clicks into calls and form fills — not a homepage that sends people hunting.",
  },
  {
    title: "You sell a product",
    detail:
      "It needs to live online properly — photos, pricing, checkout — not just sit on a shelf or in a DM.",
  },
  {
    title: "You want to rank and take bookings",
    detail:
      "A fast, mobile-first site that shows up in local search and books clients while you're on the job.",
  },
  {
    title: "You sell food or services locally",
    detail:
      "Orders and enquiries from your own neighbourhood and from people just outside it, without the phone ringing off the hook.",
  },
  {
    title: "You're short on time",
    detail:
      "A few minutes a month is all it takes — check in, describe what changed, and it's updated for you.",
  },
  {
    title: "You don't want a $3,000 bill",
    detail:
      "You need a real website without paying an agency upfront or learning a website builder to get it.",
  },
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
          <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground text-pretty">
            Built for owners doing the work themselves — not marketing teams with a design budget.
          </p>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {POINTS.map((point) => (
            <li
              key={point.title}
              className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface-2/70 px-4 py-3.5 text-[13px] leading-snug text-ink"
            >
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal text-primary-foreground">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
              <span>
                <span className="block font-semibold text-ink">{point.title}</span>
                <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">
                  {point.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
