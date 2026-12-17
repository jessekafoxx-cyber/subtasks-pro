import { ArrowRight, Check } from "lucide-react";

import { useBuildForm } from "./build-form";
import { SectionHeading } from "./ui-bits";

const INCLUDED = [
  "Custom site hosted on your domain",
  "Unlimited pages, funnels and sites",
  "The full page library, with new pages added regularly",
  "AI apps and assistants",
  "Help when you need it",
];

export function Pricing() {
  const { open } = useBuildForm();

  return (
    <section id="pricing" className="scroll-mt-24 border-y border-border bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-xl text-center">
          <span className="mono-label text-[10px] text-primary">Pricing</span>
          <SectionHeading className="mt-3">One plan. Everything included.</SectionHeading>
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
            No setup fee, no contract, no per-page pricing. Start with a free build and stay only if
            you love it.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-lg">
          <div className="relative rounded-[26px] border-2 border-primary/35 bg-card p-7 shadow-[0_30px_70px_-40px_oklch(0.5_0.222_293.5/0.55)] sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="mono-label text-[9px] text-muted-foreground">Unlimited plan</span>
                <p className="mt-2 font-display text-[44px] font-extrabold leading-none tracking-tighter text-ink">
                  $50
                  <span className="text-[15px] font-semibold tracking-normal text-muted-foreground">
                    /month
                  </span>
                </p>
              </div>
              <span className="rounded-full bg-signal-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-signal">
                $0 build
              </span>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={open}
              className="mt-7 w-full cursor-pointer rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground cta-glow transition-all hover:-translate-y-0.5 hover:cta-glow-hover"
            >
              Claim My Free Build
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
              Unlimited building. AI usage billed at cost plus a small markup.
            </p>
          </div>

          <a
            href="/upgrade"
            className="group mt-3 flex items-center justify-between gap-4 rounded-[20px] border border-border bg-card px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-ink/15 soft-card"
          >
            <span>
              <span className="block text-[13px] font-semibold text-ink">
                Want every lead followed up automatically?
              </span>
              <span className="mt-0.5 block text-[12px] text-muted-foreground">
                Upgrade to CRM + Email + SMS + Automations for $97/mo
              </span>
            </span>
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-surface-2 text-ink transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
