import { ArrowRight, Check, ShieldCheck, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { Marquee } from "./marquee";
import { PrimaryCta, SectionHeading } from "./ui-bits";

const SITE_TYPES = [
  "Plumber site",
  "Salon & spa site",
  "Dental clinic site",
  "Realtor site",
  "Café & bistro site",
  "Roofer & contractor site",
  "Gym & fitness site",
  "Electrician site",
  "Landscaper site",
  "Wellness studio site",
  "Auto detailing site",
  "Accountant site",
];

const LOCAL_TYPES = [
  "Contractors",
  "Clinics",
  "Salons & spas",
  "Realtors",
  "Restaurants",
  "Fitness studios",
  "Home services",
  "Professional trades",
];

const FREE_SETUP = [
  {
    step: "01",
    title: "Tell us about your business",
    body: "A 2-minute brief: what you sell, the area you serve, and your primary goal (calls, bookings, or leads).",
  },
  {
    step: "02",
    title: "We design and build it by hand",
    body: "Custom-coded for local conversion — not a generic template. You receive a live demo and video walkthrough in 48–72 hours.",
  },
  {
    step: "03",
    title: "Claim your site and go live",
    body: "Approve the design, we connect your custom domain, and launch. You pay $0 unless you love it.",
  },
];

const PART_ONE_FEATURES = [
  "Custom modern design (never generic cookie-cutter templates)",
  "Mobile-responsive for local smartphone shoppers",
  "Local SEO structure & Google schema markup",
  "Click-to-call, lead capture forms & booking buttons",
  "Zero dollars upfront — review your live demo before deciding",
];

const PART_TWO_FEATURES = [
  "Unlimited websites & landing pages (yes, truly unlimited)",
  "Unlimited content, image & copy changes on demand",
  "Ultra-fast enterprise cloud hosting & SSL included",
  "24/7 security monitoring & daily cloud backups",
  "Inquiries & calls delivered straight to your email or CRM",
  "No long-term contracts — cancel or pause anytime",
];

export function Pricing() {
  const { open } = useBuildForm();

  return (
    <section id="pricing" className="scroll-mt-24 border-y border-border bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        {/* Section Header with clear offer context */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="mono-label text-[10px] text-primary">
              Simple · Transparent · Unbeatable
            </span>
          </div>
          <SectionHeading className="mt-3">
            How The <span className="serif-accent text-primary">Free Local Website</span> Offer
            Works
          </SectionHeading>
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
            We removed every barrier to getting a world-class web presence for your local business.
            First, we design and build your custom site for{" "}
            <strong className="text-ink font-semibold">$0 upfront</strong>. Then, launch unlimited
            pages and request edits whenever you need for just{" "}
            <strong className="text-ink font-semibold">$50/month</strong>.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
            <span className="mono-label mr-1 text-[9px] text-muted-foreground">Tailored for</span>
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

        {/* Two distinct offer cards */}
        <div className="mx-auto mt-12 grid max-w-4xl items-stretch gap-6 lg:grid-cols-2">
          {/* ============================================================ */}
          {/* BOX 1: PART 1 · UPFRONT (The $0 Custom Build) */}
          {/* ============================================================ */}
          <div className="relative flex flex-col overflow-hidden rounded-[26px] border border-border bg-card p-7 soft-card-lg sm:p-8">
            {/* Scrolling Marquee across top of $0 build card */}
            <div className="-mx-7 -mt-7 mb-6 border-b border-border bg-surface-2/80 py-2.5 sm:-mx-8 sm:-mt-8">
              <Marquee
                duration={34}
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

            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-signal-soft px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-signal">
                Part 1 · Upfront
              </span>
              <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                Zero Risk
              </span>
            </div>

            <h3 className="mt-4 font-display text-[22px] font-extrabold leading-snug tracking-tight text-ink sm:text-[24px]">
              Your Complete Custom Website Built 100% Free
            </h3>

            <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
              Tell us about your local business. We assign a senior designer who codes and designs a
              high-speed, conversion-optimized website tailored specifically to your trade and
              market.
            </p>

            {/* Checklist */}
            <ul className="mt-5 space-y-2.5">
              {PART_ONE_FEATURES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* How Part 1 Works breakdown */}
            <div className="mt-6 rounded-2xl border border-border bg-surface-2/70 p-4">
              <span className="mono-label text-[9px] text-muted-foreground">
                How your free build works
              </span>
              <ol className="mt-3 space-y-3">
                {FREE_SETUP.map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-border bg-card font-mono text-[9px] font-semibold text-ink">
                      {item.step}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] font-semibold text-ink">{item.title}</span>
                      <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                        {item.body}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Price block & CTA */}
            <div className="mt-auto pt-6">
              <div className="mb-4 flex items-baseline justify-between border-t border-border/80 pt-4">
                <div>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Initial Build Price:
                  </span>
                  <p className="text-[11px] text-muted-foreground/80 line-through">
                    $3,000–$6,000 elsewhere
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-display text-[32px] font-extrabold tracking-tight text-ink">
                    $0
                  </span>
                  <span className="ml-1 text-[13px] font-semibold text-signal">Upfront</span>
                </div>
              </div>

              <PrimaryCta
                main="Claim Free Build Spot"
                sub="You don't pay a thing unless you love it"
                onClick={open}
                size="lg"
                className="w-full justify-between py-3"
              />
              <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
                Limited to 15 builds/month · Live preview in 48–72 hours
              </p>
            </div>
          </div>

          {/* ============================================================ */}
          {/* BOX 2: PART 2 · ONGOING POWER ($50/Month Membership) */}
          {/* ============================================================ */}
          <div className="relative flex flex-col rounded-[26px] border-2 border-primary/35 bg-card p-7 shadow-[0_30px_70px_-40px_oklch(0.5_0.222_293.5/0.55)] sm:p-8">
            <span className="absolute -top-3 right-6 rounded-full bg-signal px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-card">
              Most Popular For Local
            </span>

            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                Part 2 · Ongoing Power
              </span>
              <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                All-Inclusive
              </span>
            </div>

            <h3 className="mt-4 font-display text-[22px] font-extrabold leading-snug tracking-tight text-ink sm:text-[24px]">
              $50/Month For Unlimited Websites & Edits
            </h3>

            <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground">
              Need a new landing page for a promotion? Launching a second company or service area?
              Want ongoing updates? Pay one flat $50/month and get unlimited sites built and
              maintained.
            </p>

            {/* Sparkle callout reinforcing the $0 custom build inclusion */}
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-signal/25 bg-signal-soft px-3 py-2.5 text-[11.5px] leading-snug text-ink">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-signal" strokeWidth={2.5} />
              <span>
                <strong className="font-semibold">Free custom build included.</strong> Your primary
                site is designed and built by hand before you pay a single dollar.
              </span>
            </p>

            {/* Checklist */}
            <ul className="mt-5 space-y-2.5">
              {PART_TWO_FEATURES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Peace of mind reassurance */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-border bg-surface-2/70 p-3.5 text-[11.5px] leading-snug text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.2} />
              <span>
                <strong className="font-semibold text-ink">Cancel or pause anytime.</strong> Zero
                lock-in contracts, zero setup fees, and the site we designed for you remains yours.
              </span>
            </div>

            {/* Price block & CTA */}
            <div className="mt-auto pt-6">
              <div className="mb-4 flex items-baseline justify-between border-t border-border/80 pt-4">
                <div>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Monthly Membership:
                  </span>
                  <p className="text-[11px] text-muted-foreground/80">Everything included</p>
                </div>
                <div className="text-right">
                  <span className="font-display text-[32px] font-extrabold tracking-tight text-signal">
                    $50
                  </span>
                  <span className="ml-1 text-[13px] font-semibold text-muted-foreground">
                    /month
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={open}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-ink-foreground transition-all hover:-translate-y-0.5 hover:opacity-90"
              >
                <span>Get Unlimited Plan Access</span>
                <ArrowRight className="size-4" />
              </button>
              <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
                Unlimited building. AI usage billed at cost plus a small markup.
              </p>
            </div>
          </div>
        </div>

        {/* Upgrade upsell strip */}
        <div className="mx-auto mt-6 max-w-4xl">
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
                Upgrade to CRM + Email + SMS + Automations for $97/mo →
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
