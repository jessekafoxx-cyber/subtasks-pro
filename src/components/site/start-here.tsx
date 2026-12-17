import { ArrowRight, Check, FileText, Images, Rocket } from "lucide-react";

import { useBuildForm } from "./build-form";
import { SectionHeading } from "./ui-bits";

const CARDS = [
  {
    step: "01",
    icon: FileText,
    label: "The brief",
    title: "Six questions. Two minutes.",
    body: "That's the whole intake. No calls, no discovery deck, no waiting on a quote.",
    items: [
      "Your business name",
      "What you sell, in one line",
      "The town or area you serve",
      "Your main goal — leads, bookings or sales",
      "The style you like",
      "Your logo — optional",
    ],
  },
  {
    step: "02",
    icon: Images,
    label: "Have handy",
    title: "Photos help. Nothing is required.",
    body: "If you have a Google Business Profile, we can pull most of this ourselves.",
    items: [
      "A logo, if you already have one",
      "3–5 photos of your work or team",
      "Your domain — or we'll help you pick one",
      "The phone number and email leads should reach",
    ],
  },
  {
    step: "03",
    icon: Rocket,
    label: "What happens next",
    title: "A live preview in 48–72 hours.",
    body: "You review it on a real link, on your own phone, before anything goes live.",
    items: [
      "We design and build it by hand",
      "A short walkthrough video of your site",
      "14 days to review and request changes",
      "Go live on your domain — $0 upfront",
    ],
  },
];

export function StartHere() {
  const { open } = useBuildForm();

  return (
    <section id="start" className="scroll-mt-24 border-y border-border bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mono-label text-[10px] text-primary">Before you start</span>
          <SectionHeading className="mt-3">
            Everything you need is probably{" "}
            <span className="serif-accent text-primary">already on your phone.</span>
          </SectionHeading>
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
            There's no builder to learn and no template library to browse. You tell us about your
            business in plain English; we design the site. Here's exactly what that looks like.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.step}
                className="flex h-full flex-col rounded-[22px] border border-border bg-card p-6 soft-card"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-2.5 py-1">
                    <Icon className="size-3 text-primary" strokeWidth={2.4} />
                    <span className="mono-label text-[9px] text-ink/70">{card.label}</span>
                  </span>
                  <span className="font-serif text-[19px] font-semibold italic leading-none text-ink/25">
                    {card.step}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[17.5px] font-bold leading-tight tracking-tight text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {card.body}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-border/70 pt-5">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink"
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-border bg-card px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
            <span className="font-semibold text-ink">Not sure what to write?</span> Send us your
            Google Business Profile link and we'll pull your details, hours and photos ourselves.
          </p>
          <button
            type="button"
            onClick={open}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[12.5px] font-semibold text-ink-foreground transition-all hover:-translate-y-px hover:opacity-90"
          >
            Start my free build
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
