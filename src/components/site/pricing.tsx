import { ArrowRight, Check, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { SectionHeading } from "./ui-bits";

const INCLUDED = [
  "Your custom site, designed and built free — $0 upfront",
  "Hosted on your domain, with SSL and security included",
  "Unlimited pages, funnels and sites",
  "The full page library, with new pages added regularly",
  "AI apps and assistants",
  "Help when you need it",
];

const OFFER = [
  {
    label: "Custom website build",
    hint: "One-off · designed and built by hand",
    price: "$0",
    strike: "$3,000+",
    suffix: "upfront",
  },
  {
    label: "Unlimited Plan",
    hint: "Every page, funnel and site after that",
    price: "$50",
    strike: null,
    suffix: "/month",
  },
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
            Your custom site is built free — $0 upfront. Then $50/mo for unlimited pages. No setup
            fee, no contract, no per-page pricing.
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
                <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                  With your custom site built free
                </p>
              </div>
              <span className="rounded-full bg-signal-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-signal">
                $0 upfront
              </span>
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-surface-2/70 px-3.5">
              {OFFER.map((line, i) => (
                <div
                  key={line.label}
                  className={cn(
                    "flex items-start justify-between gap-3 py-3",
                    i > 0 && "border-t border-border/70",
                  )}
                >
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold text-ink">{line.label}</span>
                    <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                      {line.hint}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="flex items-baseline justify-end gap-1.5">
                      {line.strike ? (
                        <span className="text-[11px] text-muted-foreground line-through">
                          {line.strike}
                        </span>
                      ) : null}
                      <span className="font-display text-[19px] font-extrabold leading-none tracking-tight text-signal">
                        {line.price}
                      </span>
                    </span>
                    <span className="mt-1 block text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      {line.suffix}
                    </span>
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-3 flex items-start gap-2 rounded-xl border border-signal/25 bg-signal-soft px-3 py-2.5 text-[11.5px] leading-snug text-ink">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-signal" strokeWidth={2.5} />
              <span>
                <span className="font-semibold">Free custom build included.</span> We design and
                build your site before you pay anything — $0 upfront for the custom site page.
              </span>
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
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
