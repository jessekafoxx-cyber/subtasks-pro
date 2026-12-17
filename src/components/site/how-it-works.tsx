import { SectionHeading } from "./ui-bits";

const STEPS = [
  {
    step: "Step #1",
    title: "Claim your free build (takes 2 minutes)",
    body: "Answer a few questions about your business, your offer and the style you want. That's the whole brief.",
  },
  {
    step: "Step #2",
    title: "We build your custom site",
    body: "Designed to convert, then sent to you as a live preview with a short walkthrough video.",
  },
  {
    step: "Step #3",
    title: "Go live, then build anything",
    body: "Keep it live for $50/mo and launch unlimited pages, funnels and sites by describing what you need.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-24 border-y border-border bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="mono-label text-[10px] text-primary">How it works</span>
            <SectionHeading className="mt-3 max-w-xl">
              Three steps. No invoices in between.
            </SectionHeading>
          </div>
          <p className="max-w-xs text-[13.5px] leading-relaxed text-muted-foreground">
            Most builds go from brief to live preview in 48–72 hours.
          </p>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-3">
          {STEPS.map((item, index) => (
            <div
              key={item.step}
              className="relative overflow-hidden rounded-[22px] border border-border bg-card p-6 soft-card"
            >
              <span className="mono-label text-[9px] text-primary">{item.step}</span>
              <h3 className="mt-4 font-display text-[19px] font-bold leading-tight tracking-tight text-ink">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted-foreground">
                {item.body}
              </p>
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-6 -right-2 font-display text-[92px] font-extrabold leading-none tracking-tighter text-ink/[0.045]"
              >
                {index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
