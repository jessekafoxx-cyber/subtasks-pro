import { useState } from "react";

import { ArrowRight, Check, Globe, Search, Smartphone } from "lucide-react";

import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { PrimaryCta } from "./ui-bits";

interface TemplateItem {
  id: string;
  name: string;
  domain: string;
  category: string;
  categoryTag: string;
  description: string;
  highlight: string;
  image: string;
  imageAlt: string;
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "medical",
    name: "Clinic & Medical Practice",
    domain: "aurahealth.com",
    category: "Medical & Health",
    categoryTag: "Clinics · Wellness · Dental",
    description:
      "A calm, credible clinic layout with appointment booking, service breakdowns and a click-to-call bar for urgent enquiries.",
    highlight: "Booking",
    image:
      "https://vibe.filesafe.space/1797476885073986380/assets/74b5477e-4421-46aa-9246-c4709a412a76.png",
    imageAlt:
      "Full-page preview of a medical clinic website with a hero photo, service cards and a testimonial",
  },
  {
    id: "luxury-trade",
    name: "Auto Detailing & Ceramic Coating",
    domain: "apexstudio.com",
    category: "Auto & High-End Trade",
    categoryTag: "Detailing · Wraps · Custom",
    description:
      "A high-contrast dark layout for premium automotive work, with package tiers, a before/after gallery and an instant quote form.",
    highlight: "Quote form",
    image:
      "https://vibe.filesafe.space/1797476885073986380/assets/88ebd91a-e9a1-4e7a-af16-686502130274.png",
    imageAlt:
      "Full-page preview of a luxury auto detailing website with dark styling, gold accents and package pricing",
  },
  {
    id: "contractor",
    name: "Custom Home Builder",
    domain: "homedibuild.com",
    category: "Contractor & Real Estate",
    categoryTag: "Builders · Remodel · Roofing",
    description:
      "An architectural portfolio layout built for big-ticket contracts — project gallery, licence and insurance badges, and a site-visit booking form.",
    highlight: "Estimates",
    image:
      "https://vibe.filesafe.space/1797476885073986380/assets/3ca881ab-13db-4aaf-8ed8-23dd7eb768d2.png",
    imageAlt:
      "Full-page preview of a custom home builder website with a golden-hour hero photo and project pricing",
  },
  {
    id: "medspa",
    name: "Medspa & Aesthetics",
    domain: "elysianmedspa.com",
    category: "Salons & Wellness",
    categoryTag: "Aesthetics · Medspa · Salon",
    description:
      "A soft, editorial aesthetic layout with a treatment menu, practitioner profiles and a new-client offer that books straight into your calendar.",
    highlight: "Booking",
    image:
      "https://vibe.filesafe.space/1797476885073986380/assets/94dea63e-2bb1-4570-9586-635b2537f36d.png",
    imageAlt:
      "Full-page preview of a medical spa website in blush and cream tones with a treatment menu",
  },
  {
    id: "plumbing",
    name: "Emergency Plumbing & HVAC",
    domain: "proflowplumbing.com",
    category: "Home Services & Trades",
    categoryTag: "HVAC · Plumbing · Electric",
    description:
      "A high-urgency service layout with a sticky call button, flat-rate pricing breakdown and same-day dispatch messaging that fills the phone.",
    highlight: "Click-to-call",
    image:
      "https://vibe.filesafe.space/1797476885073986380/assets/7efa3e96-2945-4ca6-8fad-e47602ddc32b.png",
    imageAlt:
      "Full-page preview of a local plumbing website with a bold navy hero and flat-rate service cards",
  },
  {
    id: "dining",
    name: "Restaurant & Private Dining",
    domain: "heritagetable.com",
    category: "Restaurants & Hospitality",
    categoryTag: "Dining · Bistro · Catering",
    description:
      "A rich editorial food layout with a live seasonal menu, table reservations and a private-event enquiry flow for larger bookings.",
    highlight: "Reservations",
    image:
      "https://vibe.filesafe.space/1797476885073986380/assets/0ad01437-87c2-48cf-8ce2-da6d6f2fc824.png",
    imageAlt:
      "Full-page preview of a farm-to-table restaurant website in deep green with a candlelit hero photo",
  },
];

const CATEGORIES = [
  "All Templates",
  "Medical & Health",
  "Contractor & Real Estate",
  "Salons & Wellness",
  "Home Services & Trades",
  "Auto & High-End Trade",
  "Restaurants & Hospitality",
];

const BADGES = [
  {
    icon: Globe,
    title: "Custom Design, Never Generic",
    body: "Built around your brand, trade and city — not a stock AI template.",
    tone: "primary" as const,
  },
  {
    icon: Smartphone,
    title: "SEO & Mobile Responsive",
    body: "Fast, mobile-first, and set up to show up in local search.",
    tone: "signal" as const,
  },
  {
    icon: Search,
    title: "Engineered For Local Leads",
    body: "Claim your free site in 2 minutes — built for your trade, live in 48–72 hrs.",
    tone: "ink" as const,
  },
];

export function PreviewSitesGallery() {
  const { open } = useBuildForm();
  const [activeCategory, setActiveCategory] = useState("All Templates");

  const filteredTemplates =
    activeCategory === "All Templates"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <section
      id="gallery"
      className="scroll-mt-24 border-b border-border bg-background py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary sm:text-[12px]">
            Built for contractors, clinics, salons and local pros
          </p>

          <h2 className="display-tight mt-3 text-[clamp(2.1rem,4.6vw,3.6rem)] text-ink">
            Pick a Website.
            <br className="hidden sm:inline" />{" "}
            <span className="serif-accent text-primary">Make It Yours With AI.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground sm:text-[16px]">
            We'll help you turn our templates into a site that feels uniquely yours — with access to
            tools and templates to help you keep customizing as your business grows. Save time,
            launch faster, and see real results.
          </p>
        </div>

        {/* Value badges */}
        <div className="mx-auto mt-10 grid max-w-4xl gap-3.5 sm:mt-12 sm:grid-cols-3">
          {BADGES.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.title}
                className="flex items-center gap-3.5 rounded-2xl border border-border/90 bg-card p-4 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.06)] transition-all hover:border-primary/30"
              >
                <div
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-xl",
                    badge.tone === "primary" && "bg-primary/10 text-primary",
                    badge.tone === "signal" && "bg-signal-soft text-signal",
                    badge.tone === "ink" && "bg-surface-2 text-ink",
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p
                    className={cn(
                      "text-[13px] font-bold tracking-tight",
                      badge.tone === "primary" ? "text-primary" : "text-ink",
                    )}
                  >
                    {badge.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                    {badge.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Filter pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-1.5 sm:mt-12">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold transition-all",
                  active
                    ? "bg-ink text-ink-foreground shadow-sm"
                    : "border border-border bg-card text-muted-foreground hover:bg-surface-2 hover:text-ink",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Template showcase grid — the real site mockups, full page, no pop-up */}
        <div className="mt-9 grid gap-8 sm:grid-cols-2">
          {filteredTemplates.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border border-border bg-card soft-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.12)]"
            >
              {/* browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-border/70 bg-surface-2 px-3 py-2">
                <span className="size-2 rounded-full bg-ink/15" />
                <span className="size-2 rounded-full bg-ink/15" />
                <span className="size-2 rounded-full bg-ink/15" />
                <span className="ml-2 truncate rounded-full bg-card px-2.5 py-[3px] font-mono text-[10px] text-muted-foreground">
                  {item.domain}
                </span>
                <span className="ml-auto hidden shrink-0 items-center gap-1 rounded-full bg-signal-soft px-2 py-[3px] text-[9.5px] font-bold text-signal sm:inline-flex">
                  <Check className="size-2.5" strokeWidth={3} />
                  {item.highlight}
                </span>
              </div>

              {/* the actual site mockup, whole page visible */}
              <div className="relative w-full overflow-hidden bg-surface-2">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={896}
                  height={1200}
                  loading="lazy"
                  className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
                <span className="mono-label absolute bottom-3 left-3 rounded-full bg-ink/85 px-2.5 py-1 text-[9px] text-ink-foreground backdrop-blur-sm">
                  {item.categoryTag}
                </span>
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3.5 py-1.5 text-[11.5px] font-bold text-ink shadow-md backdrop-blur-sm">
                    Use this page <ArrowRight className="size-3" />
                  </span>
                </span>
              </div>

              {/* Card content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-[17px] font-bold leading-snug text-ink">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={open}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary py-2.5 text-xs font-bold text-primary-foreground shadow-xs transition-transform hover:-translate-y-0.5"
                  >
                    <span>Use this page</span>
                    <ArrowRight className="size-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm sm:gap-4 sm:px-6">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <span className="grid size-5 place-items-center rounded-full bg-signal-soft text-signal">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span>Don't see your specific trade?</span>
            </div>
            <span className="hidden text-border sm:inline">·</span>
            <p className="text-[12.5px] text-muted-foreground">
              We design custom sites for any local service, clinic or trade business.
            </p>
            <button
              type="button"
              onClick={open}
              className="cursor-pointer text-[12.5px] font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary/80"
            >
              Request your custom design →
            </button>
          </div>

          <div className="mt-8">
            <PrimaryCta
              size="lg"
              main="Claim My Free Website"
              sub="Pick any template or start from scratch — $0 upfront"
              onClick={open}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
