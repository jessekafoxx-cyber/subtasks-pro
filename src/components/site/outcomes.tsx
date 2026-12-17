import { Check, Minus, X } from "lucide-react";

import { SectionHeading } from "./ui-bits";

const CARDS = [
  {
    tone: "signal" as const,
    label: "Best case",
    title: "You get a site that brings in local customers.",
    points: [
      "You launch a page for every service, promo and event.",
      "You stop paying designers for small changes.",
      "Your phone rings from pages you described in a sentence.",
    ],
    icon: Check,
  },
  {
    tone: "neutral" as const,
    label: "Worst case",
    title: "You review it, shrug, and walk away.",
    points: [
      "We build your site before you pay anything.",
      "You decide it's not for you — and you pay nothing.",
      "No invoice, no cancellation call, no hard feelings.",
    ],
    icon: Minus,
  },
  {
    tone: "alert" as const,
    label: "Doing nothing",
    title: "Your site keeps losing local customers quietly.",
    points: [
      "Every new page still costs you a designer.",
      "Competitors launch offers while you wait for a quote.",
      "People nearby search, find nothing, and call someone else.",
    ],
    icon: X,
  },
];

const TONE = {
  signal: {
    chip: "border-signal/25 bg-signal-soft text-signal",
    dot: "bg-signal",
  },
  neutral: {
    chip: "border-border bg-secondary text-muted-foreground",
    dot: "bg-muted-foreground/50",
  },
  alert: {
    chip: "border-alert/25 bg-alert-soft text-alert",
    dot: "bg-alert",
  },
};

export function Outcomes() {
  return (
    <section id="outcomes" className="scroll-mt-24 mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mb-8 max-w-xl">
        <span className="mono-label text-[10px] text-primary">Decision time</span>
        <SectionHeading className="mt-3">
          Still on the fence? Here's how it plays out.
        </SectionHeading>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {CARDS.map((card) => (
          <div
            key={card.label}
            className="flex flex-col rounded-[22px] border border-border bg-card p-6 soft-card"
          >
            <span
              className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${TONE[card.tone].chip}`}
            >
              <card.icon className="size-3" strokeWidth={3} />
              {card.label}
            </span>
            <h3 className="mt-4 font-display text-[17.5px] font-bold leading-snug tracking-tight text-ink">
              {card.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {card.points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-[13px] leading-relaxed text-muted-foreground"
                >
                  <span
                    className={`mt-1.5 size-1.5 shrink-0 rounded-full ${TONE[card.tone].dot}`}
                  />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
