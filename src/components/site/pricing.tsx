import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, Gift, Plus, ShieldCheck, Sparkles } from "lucide-react";

import { PLANS, selectPlan } from "@/lib/plans";
import { Marquee } from "./marquee";
import { Eyebrow, GiantWord, PrimaryCta, SectionHeading } from "./ui-bits";

const SITE_HEROES = [
  {
    name: "Plumbing",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8924ea573a049f43a/01-plumbing-brightwell.png",
  },
  {
    name: "Med spa",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8261c75039a38914d/02-med-spa-maison-glow.png",
  },
  {
    name: "Bakery",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c808b5b4cd19f5caf3/03-bakery-corner-crumb.png",
  },
  {
    name: "Roofing",
    image: "https://files.leadconnectorhq.com/file/6b23d3c86d7ec56cae462b04/06-roofing-summit.png",
  },
  {
    name: "Boba",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca924ea573a049f49d/09-boba-tea-pearl-pop.png",
  },
  {
    name: "HVAC",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb96391cdf194d5618/14-hvac-comfortcraft.png",
  },
  {
    name: "Barber",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb646821a5b9dc38fa/15-barber-fade-and-co.png",
  },
  {
    name: "Dental",
    image: "https://files.leadconnectorhq.com/file/6b23d3cd08b5b4cd19f5cbb3/23-dental-lumi.png",
  },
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
    body: "Branded and custom-coded for local conversion. You receive a live demo and video walkthrough in 48–72 hours.",
  },
  {
    step: "03",
    title: "Claim your site and go live",
    body: "Approve the design, we connect your custom domain, and launch. You pay $0 unless you love it.",
  },
];

const PART_ONE_FEATURES = [
  "Branded, customized design built around your business",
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
  "New inquiries & calls delivered straight to your inbox",
  "No long-term contracts — cancel or pause anytime",
];

const BONUS_ITEMS = [
  "30-minute 1:1 with the designer who built your site",
  "We make your changes live with you on the call",
  "Free when you subscribe this month",
];

export function Pricing() {
  const navigate = useNavigate();

  const claimFree = () => {
    selectPlan(PLANS.starter);
    navigate({ to: "/checkout" });
  };

  const startPro = () => {
    selectPlan(PLANS.pro);
    navigate({ to: "/checkout" });
  };

  return (
    <section id="pricing" className="relative scroll-mt-24 overflow-hidden">
      <GiantWord className="-top-3">pricing</GiantWord>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        {/* Section Header with clear offer context */}
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Simple · Transparent · Unbeatable</Eyebrow>
          <SectionHeading className="mt-3">
            How The{" "}
            <span className="serif-accent whitespace-nowrap text-primary">Free Local Website</span>{" "}
            Offer Works
          </SectionHeading>
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
            We removed every barrier to getting a world-class web presence for your local business.
            First, we design and build your branded, customized site for{" "}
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
          {/* BOX 1: THE FREE BRANDED BUILD */}
          {/* ============================================================ */}
          <div className="price-card relative flex flex-col overflow-hidden rounded-[28px] border border-border p-7 sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-14 -top-16 size-48 rounded-full bg-primary/12 blur-3xl"
            />
            {/* Scrolling strip of real site heroes across the top of the $0 card */}
            <div className="fade-x -mx-7 -mt-7 mb-6 border-b border-border bg-surface-2/70 py-3 sm:-mx-8 sm:-mt-8">
              <Marquee
                duration={46}
                separator={false}
                items={SITE_HEROES.map((site) => (
                  <figure
                    key={site.name}
                    className="site-thumb relative h-[76px] w-[136px] shrink-0 overflow-hidden rounded-xl bg-card"
                  >
                    <img
                      src={site.image}
                      alt={`${site.name} website hero`}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover object-top"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-linear-to-t from-ink/80 via-ink/40 to-transparent px-2 pb-1 pt-4 text-[9px] font-semibold text-ink-foreground">
                      <span className="size-1 rounded-full bg-signal" />
                      {site.name}
                    </span>
                  </figure>
                ))}
              />
            </div>

            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-signal-soft px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-signal">
                Free Build
              </span>
              <span className="rounded-full border border-border bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
                Zero Risk
              </span>
            </div>

            <h3 className="mt-4 font-display text-[22px] font-extrabold leading-snug tracking-tight text-ink sm:text-[24px]">
              Your Branded &amp; Customized Website Built 100% Free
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

            {/* How your free build works */}
            <div className="inner-panel mt-6 rounded-2xl border border-border/80 p-4">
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
                onClick={claimFree}
                size="lg"
                className="w-full justify-between"
              />
              <p className="mt-2.5 text-center text-[11px] text-muted-foreground">
                Limited to 99 builds/month · Live preview in 48–72 hours
              </p>
            </div>
          </div>

          {/* ============================================================ */}
          {/* BOX 2: THE $50/MONTH UNLIMITED PLAN */}
          {/* ============================================================ */}
          <div className="price-card-glass relative flex flex-col rounded-[28px] border-2 border-primary/35 p-7 sm:p-8">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[26px]"
            >
              <div className="absolute -left-16 -top-20 size-56 rounded-full bg-primary/14 blur-3xl" />
              <div className="absolute -bottom-24 -right-16 size-56 rounded-full bg-aqua/18 blur-3xl" />
            </div>
            <span className="absolute -top-3 right-6 rounded-full bg-signal px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-card">
              Most Popular For Local
            </span>

            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
                Unlimited Plan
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

            {/* Sparkle callout reinforcing the $0 branded build inclusion */}
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-signal/25 bg-signal-soft px-3 py-2.5 text-[11.5px] leading-snug text-ink shadow-[inset_0_1px_0_oklch(1_0_0/0.65)]">
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-signal" strokeWidth={2.5} />
              <span>
                <strong className="font-semibold">Free branded build included.</strong> Your primary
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
            <div className="inner-panel mt-5 flex items-start gap-2.5 rounded-xl border border-border/80 p-3.5 text-[11.5px] leading-snug text-muted-foreground">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.2} />
              <span>
                <strong className="font-semibold text-ink">Cancel or pause anytime.</strong> Zero
                lock-in contracts, zero setup fees, and the site we designed for you remains yours.
              </span>
            </div>

            {/* Launch anything strip */}
            <div className="mt-5">
              <span className="mono-label text-[9px] text-muted-foreground">
                Launch a page for anything
              </span>
              <div className="mt-2.5 grid grid-cols-4 gap-2">
                {SITE_HEROES.slice(0, 3).map((site) => (
                  <figure
                    key={site.name}
                    className="site-thumb relative h-[64px] overflow-hidden rounded-lg bg-card"
                  >
                    <img
                      src={site.image}
                      alt={`${site.name} page preview`}
                      loading="lazy"
                      className="h-full w-full scale-[1.06] object-cover object-top"
                    />
                  </figure>
                ))}
                <div className="grid h-[64px] place-items-center rounded-lg border border-dashed border-primary/35 bg-primary/5 text-primary">
                  <Plus className="size-4" strokeWidth={2.4} />
                </div>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {[
                  "Landing pages",
                  "Funnels",
                  "Booking pages",
                  "Seasonal promos",
                  "Second location",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-card/80 px-2.5 py-1 text-[10.5px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bonus: complimentary customization call for new subscribers */}
            <div className="mt-5 rounded-2xl border border-primary/25 bg-primary/5 p-3.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-card px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
                <Gift className="size-3" strokeWidth={2.6} />
                Bonus for new subscribers
              </span>
              <p className="mt-2 text-[12px] font-semibold leading-snug text-ink">
                A complimentary customization call, on us
              </p>
              <ul className="mt-2 space-y-1.5">
                {BONUS_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[11.5px] leading-snug text-muted-foreground"
                  >
                    <span className="mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                      <Check className="size-2" strokeWidth={3.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price block & CTA */}
            <div className="mt-auto pt-6">
              <div className="glass-chip mb-4 flex items-baseline justify-between rounded-2xl border border-border/60 px-4 py-3">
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
                onClick={startPro}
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
            className="group flex items-center justify-between gap-4 rounded-[20px] border border-border bg-card px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-ink/15 soft-card"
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
