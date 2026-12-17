import { useState } from "react";

import {
  ArrowRight,
  Check,
  Eye,
  Globe,
  PhoneCall,
  Search,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { PrimaryCta } from "./ui-bits";

interface TemplateItem {
  id: string;
  name: string;
  brand: string;
  category: string;
  categoryTag: string;
  description: string;
  exclusive?: boolean;
  photo: string;
  photoAlt: string;
  features: string[];
  highlight: string;
  mockup: {
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    badges: string[];
  };
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "medical",
    name: "Aura Health & Specialty Clinic",
    brand: "Aura Health",
    category: "Medical & Health",
    categoryTag: "Clinics · Wellness · Dental",
    description:
      "A calm, credible clinic layout with appointment booking, service breakdowns and a click-to-call bar for urgent enquiries.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/d49762e6-5513-46ff-84e4-aa1755ee6ffc.png",
    photoAlt: "Doctor speaking with a patient in a bright modern clinic reception",
    features: [
      "Click-to-call emergency bar",
      "Specialty services breakdown",
      "Direct calendar booking",
    ],
    highlight: "Booking",
    mockup: {
      heroTitle: "Compassionate Care for Your Family's Lifelong Health",
      heroSubtitle:
        "Board-certified specialists delivering personalized care in your local community.",
      ctaText: "Book Appointment",
      badges: ["Cardiology", "Pediatrics", "Dermatology"],
    },
  },
  {
    id: "luxury-trade",
    name: "Apex Studio & Auto Detailing",
    brand: "Apex Studio",
    category: "Auto & High-End Trade",
    categoryTag: "Detailing · Wraps · Custom",
    description:
      "A high-contrast dark layout for premium automotive work, with package tiers, a before/after gallery and an instant quote form.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/b52cc8d8-df69-4b77-b636-c64eefee4dcb.png",
    photoAlt: "Detailer polishing the hood of a luxury car in a dark studio",
    features: [
      "Package tier comparison",
      "Before/after project gallery",
      "Instant quote request form",
    ],
    highlight: "Quote form",
    mockup: {
      heroTitle: "Bespoke Ceramic Coating & Luxury Paint Protection",
      heroSubtitle: "Master technicians preserving showroom finish, warranted for years.",
      ctaText: "Get Instant Quote",
      badges: ["Ceramic Pro", "Paint Correction", "XPEL Certified"],
    },
  },
  {
    id: "contractor",
    name: "Homedi Architectural Construction",
    brand: "Homedi",
    category: "Contractor & Real Estate",
    categoryTag: "Builders · Remodel · Roofing",
    description:
      "An architectural portfolio layout built for big-ticket contracts — project gallery, licence and insurance badges, and a site-visit booking form.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/469ea418-9999-4272-8032-33b6114d26dd.png",
    photoAlt: "Modern custom-built home exterior at golden hour",
    features: [
      "Recent project showcase gallery",
      "Permit & insurance badge strip",
      "On-site consultation booking",
    ],
    highlight: "Estimates",
    mockup: {
      heroTitle: "Architectural Custom Homes Built for Generations",
      heroSubtitle:
        "From blueprint to master craftsmanship — licensed contractors, on time and on budget.",
      ctaText: "Schedule Site Visit",
      badges: ["Licensed & Insured", "Fixed-Price Quote", "25-Yr Warranty"],
    },
  },
  {
    id: "medspa",
    name: "Elysian Medspa & Aesthetics",
    brand: "Elysian",
    category: "Salons & Wellness",
    categoryTag: "Aesthetics · Medspa · Salon",
    description:
      "A soft, editorial aesthetic layout with a treatment menu, practitioner profiles and a new-client offer that books straight into your calendar.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/45364149-4383-4bdf-8ad8-2d4e3d5ede58.png",
    photoAlt: "Serene minimalist medspa treatment room in blush and cream tones",
    features: [
      "Treatment menu with upfront pricing",
      "Provider credential profiles",
      "New client offer booking flow",
    ],
    highlight: "Booking",
    mockup: {
      heroTitle: "Natural Rejuvenation Crafted by Medical Aesthetic Practitioners",
      heroSubtitle: "Subtle, radiant enhancements with clinical-grade skincare.",
      ctaText: "Reserve Consultation",
      badges: ["Botox & Fillers", "HydraFacial", "Laser Resurfacing"],
    },
  },
  {
    id: "plumbing",
    name: "ProFlow Plumbing & Climate Care",
    brand: "ProFlow",
    category: "Home Services & Trades",
    categoryTag: "HVAC · Plumbing · Electric",
    description:
      "A high-urgency service layout with a sticky call button, flat-rate pricing breakdown and same-day dispatch messaging that fills the phone.",
    exclusive: false,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/67ec1331-b9e6-48e9-88c4-dae6189a8a2d.png",
    photoAlt: "Plumber working under a kitchen sink in a bright home",
    features: [
      "Floating click-to-call mobile footer",
      "Upfront flat-rate pricing breakdown",
      "Service area & response time map",
    ],
    highlight: "Click-to-call",
    mockup: {
      heroTitle: "Emergency 24/7 Local Plumbing & Drain Cleaning",
      heroSubtitle: "No overtime charges on weekends. Licensed master plumbers at your door.",
      ctaText: "Call (555) 482-1920",
      badges: ["Same-Day Service", "No Dispatch Fee", "Upfront Pricing"],
    },
  },
  {
    id: "dining",
    name: "The Heritage Table & Private Dining",
    brand: "Heritage",
    category: "Restaurants & Hospitality",
    categoryTag: "Dining · Bistro · Catering",
    description:
      "A rich editorial food layout with a live seasonal menu, table reservations and a private-event enquiry flow for larger bookings.",
    exclusive: false,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/7a3e5901-e0a4-478a-b8a5-94a77d545302.png",
    photoAlt: "Warm candlelit bistro interior with a plated dish in the foreground",
    features: [
      "Live digital seasonal menu",
      "Private room event planner",
      "One-click table reservations",
    ],
    highlight: "Reservations",
    mockup: {
      heroTitle: "Farm-to-Table Gastronomy & Curated Sommelier Cellar",
      heroSubtitle: "Locally sourced ingredients over hardwood fires. Reservations recommended.",
      ctaText: "Reserve a Table",
      badges: ["Seasonal Menu", "Outdoor Patio", "Private Cellar"],
    },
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
  const [previewModalItem, setPreviewModalItem] = useState<TemplateItem | null>(null);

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

        {/* Template showcase grid */}
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border border-border bg-card soft-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.12)]"
            >
              {/* Website mockup */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-surface-2">
                <div className="absolute inset-0 flex flex-col">
                  {/* site nav */}
                  <div className="flex items-center justify-between px-3.5 pb-2 pt-3">
                    <span className="font-display text-[10.5px] font-extrabold tracking-tight text-ink">
                      {item.brand}
                    </span>
                    <div className="hidden items-center gap-2.5 text-[8px] font-medium text-ink/50 sm:flex">
                      <span>Services</span>
                      <span>About</span>
                      <span>Contact</span>
                    </div>
                    <span className="rounded-full bg-ink px-2 py-1 text-[7.5px] font-bold text-ink-foreground">
                      {item.mockup.ctaText}
                    </span>
                  </div>

                  {/* hero photo */}
                  <div className="relative mx-2.5 flex-1 overflow-hidden rounded-lg">
                    <img
                      src={item.photo}
                      alt={item.photoAlt}
                      loading="lazy"
                      className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
                    <div className="absolute left-2.5 top-2.5 z-10">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8.5px] font-extrabold uppercase tracking-wider shadow-sm",
                          item.exclusive
                            ? "bg-black/85 text-white backdrop-blur-sm"
                            : "bg-white/90 text-black backdrop-blur-sm",
                        )}
                      >
                        {item.exclusive ? (
                          <>
                            <Sparkles className="size-2.5 text-amber-300" />
                            Exclusive
                          </>
                        ) : (
                          "Free Build"
                        )}
                      </span>
                    </div>
                    <div className="relative flex h-full flex-col justify-end p-3">
                      <p className="line-clamp-2 text-[11.5px] font-extrabold leading-tight tracking-tight text-white">
                        {item.mockup.heroTitle}
                      </p>
                      <p className="mt-1 line-clamp-1 text-[8.5px] leading-snug text-white/75">
                        {item.mockup.heroSubtitle}
                      </p>
                      <span className="mt-2 inline-flex w-fit items-center rounded-full bg-white px-2.5 py-1 text-[8px] font-bold text-black shadow-sm">
                        {item.mockup.ctaText}
                      </span>
                    </div>
                  </div>

                  {/* mini service strip */}
                  <div className="grid grid-cols-3 gap-1.5 px-2.5 py-2">
                    {item.mockup.badges.map((badge) => (
                      <div
                        key={badge}
                        className="truncate rounded-md border border-border/70 bg-card px-1.5 py-1 text-[7px] font-semibold text-ink/65"
                      >
                        {badge}
                      </div>
                    ))}
                  </div>
                </div>

                {/* hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100">
                  <button
                    type="button"
                    onClick={() => setPreviewModalItem(item)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-black shadow-lg transition-transform duration-200 hover:scale-105"
                  >
                    <Eye className="size-3.5" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>

              {/* Card content */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-label truncate text-[9px] text-primary">
                    {item.categoryTag}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-signal-soft px-2 py-0.5 text-[10px] font-bold text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                    {item.highlight}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-[16.5px] font-bold text-ink">{item.name}</h3>

                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-border/70 pt-3 text-[11.5px] text-ink/85">
                  {item.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check className="size-3 shrink-0 text-signal" strokeWidth={3} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center gap-2 pt-5">
                  <button
                    type="button"
                    onClick={() => setPreviewModalItem(item)}
                    className="flex-1 cursor-pointer rounded-full border border-border bg-surface-2/80 py-2 text-center text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={open}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-xs font-bold text-primary-foreground shadow-xs transition-transform hover:-translate-y-0.5"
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

      {/* Preview modal */}
      {previewModalItem ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[24px] border border-border bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border bg-surface-2 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-rose-400" />
                <span className="size-2.5 rounded-full bg-amber-400" />
                <span className="size-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 rounded-md bg-card px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                  https://preview.freelocal.com/{previewModalItem.id}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModalItem(null)}
                className="grid size-7 place-items-center rounded-full bg-surface-2 text-muted-foreground hover:bg-border hover:text-ink"
                aria-label="Close preview"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[calc(90vh-120px)] overflow-y-auto p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="mono-label text-[10px] text-primary">
                    {previewModalItem.category}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-ink">
                    {previewModalItem.name}
                  </h3>
                </div>
                <span className="rounded-full bg-signal-soft px-3 py-1 text-xs font-bold text-signal">
                  {previewModalItem.highlight}
                </span>
              </div>

              {/* Simulated hero */}
              <div className="relative mt-6 overflow-hidden rounded-2xl border border-border/80">
                <img
                  src={previewModalItem.photo}
                  alt={previewModalItem.photoAlt}
                  className="h-56 w-full object-cover sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/10" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                    <Sparkles className="size-3" />
                    Set up to show up in local search
                  </span>
                  <h4 className="mt-3 max-w-xl font-display text-xl font-extrabold leading-snug text-white sm:text-2xl">
                    {previewModalItem.mockup.heroTitle}
                  </h4>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/75">
                    {previewModalItem.mockup.heroSubtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewModalItem(null);
                        open();
                      }}
                      className="rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-primary-foreground shadow-sm hover:opacity-90"
                    >
                      {previewModalItem.mockup.ctaText}
                    </button>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80">
                      <PhoneCall className="size-3.5 text-signal" />
                      Click-to-call ready
                    </span>
                  </div>
                </div>
              </div>

              {/* Included features */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {previewModalItem.features.map((f) => (
                  <div key={f} className="rounded-xl border border-border bg-card p-3.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-ink">
                      <Check className="size-3.5 text-signal" />
                      <span>{f}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Pre-coded and wired to your phone and email on launch.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border bg-surface-2 px-6 py-4">
              <span className="text-xs text-muted-foreground">
                Want this exact site customized for your business for $0?
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewModalItem(null)}
                  className="rounded-full px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-ink"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewModalItem(null);
                    open();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-bold text-ink-foreground hover:opacity-90"
                >
                  <span>Use this page</span>
                  <ArrowRight className="size-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
