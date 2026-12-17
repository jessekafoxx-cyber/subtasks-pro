import { ArrowRight, Check, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { Marquee } from "./marquee";
import { PrimaryCta, SectionHeading } from "./ui-bits";

const SITE_TYPES = [
  "Plumber site",
  "Salon site",
  "Clinic site",
  "Realtor site",
  "Café site",
  "Roofer site",
  "Gym site",
  "Dentist site",
  "Landscaper site",
  "Studio site",
];

const LOCAL_TYPES = [
  "Contractors",
  "Clinics",
  "Salons & spas",
  "Realtors",
  "Restaurants",
  "Studios",
  "Home services",
];

const FREE_SETUP = [
  {
    step: "01",
    title: "Tell us about your business",
    body: "A 2-minute brief: what you sell, the area you serve, and the one thing you want the site to do.",
  },
  {
    step: "02",
    title: "We design and build it by hand",
    body: "A custom site — not a template. You get a live preview plus a walkthrough video in 48–72 hours.",
  },
  {
    step: "03",
    title: "Claim your site and go live",
    body: "Approve the build, we point your domain and launch. You pay nothing unless you love it.",
  },
];

const FREE_INCLUDED = [
  "Custom design, built for local search",
  "Mobile + desktop, fast and secure",
  "Enquiry forms straight to your inbox",
  "Hosting, SSL and domain setup included",
  "Yours to review for 14 days — no invoice",
];

const PLAN_INCLUDED = [
  "Unlimited pages, funnels and sites",
  "Every page type we build — service, promo, booking, event",
  "AI apps and assistants",
  "Hosting, SSL and your domain, managed for you",
  "SEO basics built in, so locals find you",
  "Every edit included, no per-page fees",
  "Help when you need it",
];

export function Pricing() {
  const { open } = useBuildForm();

  return (
    <section id="pricing" className="scroll-mt-24 border-y border-border bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mono-label text-[10px] text-primary">Pricing</span>
          <SectionHeading className="mt-3">
            Free to build. <span className="serif-accent text-primary">$50/mo</span> to grow.
          </SectionHeading>
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
            Two steps, no surprises: we build your local business a custom site for $0 upfront, then
            you launch unlimited pages for $50/mo. No setup fee, no contract, no per-page pricing.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
            <span className="mono-label mr-1 text-[9px] text-muted-foreground">Built for</span>
            {LOCAL_TYPES.map((type) => (
              <span
                key={type}
                className="rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl items-start gap-5 lg:grid-cols-2">
          {/* ---------- box 1: the free custom site build ---------- */}
          <div className="relative flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-card p-7 soft-card-lg sm:p-8">
            {/* scrolling strip of what we build — the $0 side */}
            <div className="-mx-7 -mt-7 mb-6 border-b border-border bg-surface-2/70 py-2.5 sm:-mx-8 sm:-mt-8">
              <Marquee
                duration={38}
                items={SITE_TYPES.map((type) => (
                  <span
                    key={type}
                    className="whitespace-nowrap text-[11.5px] font-medium text-muted-foreground"
                  >
                    {type}
                  </span>
                ))}
              />
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="mono-label text-[9px] text-signal">Step 1 · Free</span>
                <p className="mt-2 font-display text-[44px] font-extrabold leading-none tracking-tighter text-ink">
                  $0
                  <span className="text-[15px] font-semibold tracking-normal text-muted-foreground">
                    upfront
                  </span>
                </p>
                <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                  Custom website build · <span className="line-through">$3,000+</span> anywhere else
                </p>
              </div>
              <span className="whitespace-nowrap rounded-full bg-signal-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-signal">
                No card
              </span>
            </div>

            <p className="mt-5 text-[13px] leading-relaxed text-muted-foreground">
              A conversion-ready site for your local business — designed and built by hand, then
              handed over to you. Claim it, and it's live on your own domain.
            </p>

            <div className="mt-5 rounded-2xl border border-border bg-surface-2/70 p-4">
              <span className="mono-label text-[9px] text-muted-foreground">
                Your free build setup
              </span>
              <ol className="mt-3 space-y-3">
                {FREE_SETUP.map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-border bg-card font-mono text-[9px] font-semibold text-ink">
                      {item.step}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12.5px] font-semibold text-ink">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block text-[11.5px] leading-snug text-muted-foreground">
                        {item.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="mt-5 space-y-2.5">
              {FREE_INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-ink"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-7">
              <PrimaryCta
                main="Claim my free site"
                sub="You don't pay a thing unless you love it"
                onClick={open}
                size="lg"
                className="w-full justify-between py-3"
              />
              <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
                Limited builds each month · live preview in 48–72 hours
              </p>
            </div>
          </div>

          {/* ---------- box 2: the unlimited plan ---------- */}
          <div className="relative flex h-full flex-col rounded-[26px] border-2 border-primary/35 bg-card p-7 shadow-[0_30px_70px_-40px_oklch(0.5_0.222_293.5/0.55)] sm:p-8">
            <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-primary-foreground">
              After your free build
            </span>
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="mono-label text-[9px] text-muted-foreground">
                  Step 2 · Unlimited plan
                </span>
                <p className="mt-2 font-display text-[44px] font-extrabold leading-none tracking-tighter text-ink">
                  $50
                  <span className="text-[15px] font-semibold tracking-normal text-muted-foreground">
                    /month
                  </span>
                </p>
                <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                  Every page, funnel and site after that
                </p>
              </div>
              <span className="whitespace-nowrap rounded-full bg-signal-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-signal">
                $0 upfront
              </span>
            </div>

            <p className="mt-5 text-[13px] leading-relaxed text-muted-foreground">
              Keep your site live and launch anything else your business needs — a page per service,
              per offer, per town. Describe it in one sentence and it's built.
            </p>

            <p className="mt-5 flex items-start gap-2 rounded-xl border border-signal/25 bg-signal-soft px-3 py-2.5 text-[11.5px] leading-snug text-ink">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-signal" strokeWidth={2.5} />
              <span>
                <span className="font-semibold">Free custom build included.</span> Your site is
                designed and built before you pay anything.
              </span>
            </p>

            <ul className="mt-5 space-y-2.5">
              {PLAN_INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-snug text-ink"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <p className="mt-5 rounded-xl border border-border bg-surface-2/70 px-3.5 py-2.5 text-[11.5px] leading-snug text-muted-foreground">
              <span className="font-semibold text-ink">Cancel anytime.</span> No contract, no setup
              fee — and the site we built for you stays yours.
            </p>

            <div className="mt-auto pt-7">
              <button
                type="button"
                onClick={open}
                className="w-full cursor-pointer rounded-full bg-ink py-3.5 text-sm font-semibold text-ink-foreground transition-all hover:-translate-y-0.5 hover:opacity-90"
              >
                Claim My Free Build
              </button>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
                Unlimited building. AI usage billed at cost plus a small markup.
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-4 max-w-4xl">
          <a
            href="/upgrade"
            className={cn(
              "group flex items-center justify-between gap-4 rounded-[20px] border border-border bg-card px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-ink/15 soft-card",
            )}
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
