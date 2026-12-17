import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Eye,
  ExternalLink,
  Globe,
  Layers,
  PhoneCall,
  Sparkles,
  Star,
  X,
  Zap,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { PrimaryCta, SectionHeading } from "./ui-bits";

interface TemplateItem {
  id: string;
  name: string;
  category: string;
  categoryTag: string;
  description: string;
  exclusive?: boolean;
  accentColor: string;
  features: string[];
  conversionRate: string;
  mockup: {
    heroTitle: string;
    heroSubtitle: string;
    ctaText: string;
    badges: string[];
    theme: "light" | "dark" | "navy" | "rose";
    stats?: { label: string; value: string };
  };
}

const TEMPLATES: TemplateItem[] = [
  {
    id: "medical",
    name: "Aura Health & Specialty Clinic",
    category: "Medical & Health",
    categoryTag: "Clinics · Wellness · Dental",
    description:
      "Modern medical and dental architecture with direct patient appointment booking and HIPAA-compliant intake forms.",
    exclusive: true,
    accentColor: "oklch(0.55 0.2 250)",
    features: [
      "Click-to-call emergency bar",
      "Specialty services breakdown",
      "Direct calendar booking",
    ],
    conversionRate: "14.2% local booking rate",
    mockup: {
      heroTitle: "Compassionate Care for Your Family's Lifelong Health",
      heroSubtitle:
        "Board-certified specialists delivering personalized medical treatments in your local community.",
      ctaText: "Book Appointment",
      badges: ["Cardiology", "Pediatrics", "Dermatology", "Family Care"],
      theme: "light",
      stats: { label: "Patient Rating", value: "4.9 ★ (420+ reviews)" },
    },
  },
  {
    id: "luxury-trade",
    name: "Apex Studio & Auto Detailing",
    category: "Auto & High-End Trade",
    categoryTag: "Detailing · Wraps · Custom",
    description:
      "Sleek, high-contrast dark aesthetic built for automotive restyling, ceramic coating, and premium trade services.",
    exclusive: true,
    accentColor: "oklch(0.65 0.24 330)",
    features: [
      "Package tier comparison",
      "High-res before/after slider",
      "Instant quote deposit engine",
    ],
    conversionRate: "18.6% consultation rate",
    mockup: {
      heroTitle: "Bespoke Ceramic Coating & Luxury Paint Protection",
      heroSubtitle:
        "Master technicians preserving showroom finish with lifetime warranted ceramic and XPEL films.",
      ctaText: "Get Instant Quote",
      badges: ["Ceramic Pro", "Paint Correction", "XPEL Certified", "Free Loaner"],
      theme: "dark",
      stats: { label: "Completed Builds", value: "1,200+ vehicles" },
    },
  },
  {
    id: "contractor",
    name: "Homedi Architectural Construction",
    category: "Contractor & Real Estate",
    categoryTag: "Builders · Remodel · Roofing",
    description:
      "Clean architectural portfolio layout with instant floorplan estimator and project gallery designed for big-ticket contracts.",
    exclusive: true,
    accentColor: "oklch(0.45 0.18 260)",
    features: [
      "Recent project showcase gallery",
      "Permit & insurance badge strip",
      "On-site consultation booking",
    ],
    conversionRate: "12.8% estimate request rate",
    mockup: {
      heroTitle: "Architectural Custom Homes Built for Generations",
      heroSubtitle:
        "From blueprint to master craftsmanship. Licensed general contractors delivering on-time & on-budget.",
      ctaText: "Schedule Free Site Visit",
      badges: ["Licensed & Insured", "25-Yr Structural Warranty", "Fixed-Price Quote"],
      theme: "navy",
      stats: { label: "Avg Project Value", value: "$180K–$1.2M" },
    },
  },
  {
    id: "medspa",
    name: "Elysian Medspa & Aesthetics",
    category: "Salons & Wellness",
    categoryTag: "Aesthetics · Medspa · Salon",
    description:
      "Elegantly spaced botanical aesthetics with integrated stylist selection, treatment menus, and seasonal voucher popups.",
    exclusive: true,
    accentColor: "oklch(0.6 0.16 350)",
    features: [
      "Treatment menu with upfront pricing",
      "Provider credential profiles",
      "New client special promotion modal",
    ],
    conversionRate: "21.4% first-visit booking",
    mockup: {
      heroTitle: "Natural Rejuvenation Crafted by Medical Aesthetic Practitioners",
      heroSubtitle:
        "Subtle, radiant enhancements with clinical-grade skincare and non-invasive facial sculpting.",
      ctaText: "Reserve Consultation",
      badges: ["Botox & Fillers", "HydraFacial MD", "Laser Resurfacing", "Morpheus8"],
      theme: "rose",
      stats: { label: "Repeat Client Rate", value: "88% returning" },
    },
  },
  {
    id: "plumbing",
    name: "ProFlow Plumbing & Climate Care",
    category: "Home Services & Trades",
    categoryTag: "HVAC · Plumbing · Electric",
    description:
      "High-urgency emergency layout featuring 30-minute dispatch guarantees, financing breakdown, and prominent tap-to-call headers.",
    exclusive: false,
    accentColor: "oklch(0.55 0.22 145)",
    features: [
      "Floating click-to-call mobile footer",
      "Upfront flat-rate pricing breakdown",
      "Real-time technician arrival tracking",
    ],
    conversionRate: "24.1% mobile call conversion",
    mockup: {
      heroTitle: "Emergency 24/7 Local Plumbing & Drain Cleaning in 30 Mins",
      heroSubtitle:
        "No overtime charges on weekends. Licensed, background-checked master plumbers at your door.",
      ctaText: "Call Now: (555) 482-1920",
      badges: ["Same-Day Service", "Zero Dispatch Fee", "A+ BBB Rated", "Upfront Pricing"],
      theme: "light",
      stats: { label: "Avg Arrival Time", value: "28 minutes" },
    },
  },
  {
    id: "dining",
    name: "The Heritage Table & Private Dining",
    category: "Restaurants & Hospitality",
    categoryTag: "Dining · Bistro · Catering",
    description:
      "Rich editorial food presentation with synchronized OpenTable / Resy booking and private event banquet inquiry workflows.",
    exclusive: false,
    accentColor: "oklch(0.6 0.18 45)",
    features: [
      "Live digital seasonal menu",
      "Private room event planner",
      "One-click table reservations",
    ],
    conversionRate: "19.5% table reservation rate",
    mockup: {
      heroTitle: "Farm-to-Table Gastronomy & Curated Sommelier Cellar",
      heroSubtitle:
        "Locally sourced ingredients prepared over hardwood fires. Reservations recommended for dinner.",
      ctaText: "Reserve a Table",
      badges: ["Michelin Recommended", "Outdoor Patio", "Private Cellar", "Valet Parking"],
      theme: "dark",
      stats: { label: "Weekend Booking", value: "100% capacity" },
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
        {/* Top Header with Blue Eyebrow like reference image */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-primary sm:text-[12px]">
            Used by Contractors, Clinics, Salons, and Local Pros
          </p>

          <h2 className="display-tight mt-3 text-[clamp(2.1rem,4.6vw,3.6rem)] text-ink">
            Pick a Website.
            <br className="hidden sm:inline" />{" "}
            <span className="serif-accent text-primary">Make It Yours With AI.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground sm:text-[16px]">
            Preview sites you can have built for free. Browse our conversion-tested local blueprints
            — tell us which style you like and we'll tailor it to your exact trade with your logo,
            colors, and city.
          </p>
        </div>

        {/* 3 Pill / Value Badges Row from Reference Image */}
        <div className="mx-auto mt-10 grid max-w-4xl gap-3.5 sm:mt-12 sm:grid-cols-3">
          {/* Badge 1: Webflow/Trade Blueprints */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-border/90 bg-card p-4 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.06)] transition-all hover:border-primary/30">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <Globe className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-bold tracking-tight text-primary">
                Access 40+ Local Trade Sites
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                $4,500+ in custom design. $0 upfront.
              </p>
            </div>
          </div>

          {/* Badge 2: Custom Tailored */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-border/90 bg-card p-4 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.06)] transition-all hover:border-primary/30">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-signal-soft text-signal">
              <Layers className="size-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-bold tracking-tight text-ink">100% Custom Tailored</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Copy, photography & branding included.
              </p>
            </div>
          </div>

          {/* Badge 3: Engineered for Leads */}
          <div className="flex items-center gap-3.5 rounded-2xl border border-border/90 bg-card p-4 shadow-[0_4px_20px_-12px_rgba(0,0,0,0.06)] transition-all hover:border-primary/30">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-ink">
              <Zap className="size-5 text-signal" fill="currentColor" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] font-bold tracking-tight text-ink">
                Engineered For Local Leads
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Click-to-call, quote forms & booking built-in.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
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

        {/* Large Visual Template Showcase Grid */}
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((item) => {
            const isDark = item.mockup.theme === "dark";
            const isNavy = item.mockup.theme === "navy";
            const isRose = item.mockup.theme === "rose";

            return (
              <div
                key={item.id}
                className="group relative flex flex-col overflow-hidden rounded-[22px] border border-border bg-card soft-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.12)]"
              >
                {/* Visual Website Mockup Box */}
                <div
                  className={cn(
                    "relative aspect-[16/11] w-full overflow-hidden p-4 sm:p-5",
                    isDark && "bg-slate-950 text-slate-100",
                    isNavy && "bg-slate-900 text-slate-100",
                    isRose && "bg-gradient-to-br from-rose-50 to-pink-100/60 text-slate-900",
                    !isDark &&
                      !isNavy &&
                      !isRose &&
                      "bg-gradient-to-br from-slate-50 to-blue-50/70 text-slate-900",
                  )}
                >
                  {/* Subtle ambient lighting */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-primary/20 blur-3xl transition-opacity group-hover:opacity-100"
                  />

                  {/* Exclusive Tag in Top-Left (as seen in user attachment) */}
                  {item.exclusive ? (
                    <div className="absolute left-3.5 top-3.5 z-10">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                        <Sparkles className="size-2.5 text-amber-300" />
                        Exclusive
                      </span>
                    </div>
                  ) : (
                    <div className="absolute left-3.5 top-3.5 z-10">
                      <span className="inline-flex items-center rounded-full bg-card/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ink/75 shadow-xs backdrop-blur-sm">
                        High Conversion
                      </span>
                    </div>
                  )}

                  {/* Top Mockup Header Bar */}
                  <div className="flex items-center justify-between pt-6 text-[10px] font-semibold opacity-75">
                    <span className="truncate max-w-[140px] font-display font-bold">
                      {item.name.split("&")[0]}
                    </span>
                    <div className="flex items-center gap-1 text-[9px]">
                      <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Live demo</span>
                    </div>
                  </div>

                  {/* Simulated Hero Layout inside Mockup */}
                  <div className="mt-3.5 space-y-2">
                    <p className="line-clamp-2 text-[13px] font-extrabold leading-snug tracking-tight">
                      {item.mockup.heroTitle}
                    </p>
                    <p className="line-clamp-2 text-[10.5px] leading-relaxed opacity-75">
                      {item.mockup.heroSubtitle}
                    </p>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-white shadow-xs">
                        {item.mockup.ctaText}
                      </span>
                      {item.mockup.stats ? (
                        <span className="text-[10px] font-semibold opacity-85">
                          {item.mockup.stats.value}
                        </span>
                      ) : null}
                    </div>

                    {/* Simulated Service / Badge Strip at Bottom of Mockup */}
                    <div className="mt-3.5 flex flex-wrap gap-1 border-t border-black/10 pt-2.5 dark:border-white/10">
                      {item.mockup.badges.slice(0, 3).map((badge) => (
                        <span
                          key={badge}
                          className="rounded-md bg-black/5 px-2 py-0.5 text-[9px] font-medium backdrop-blur-xs dark:bg-white/10"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Overlay with Preview Button */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setPreviewModalItem(item)}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-black shadow-lg transition-transform duration-200 hover:scale-105"
                    >
                      <Eye className="size-3.5" />
                      <span>Interactive Preview</span>
                    </button>
                  </div>
                </div>

                {/* Card Content & Features */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono-label text-[9px] text-primary">{item.categoryTag}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-signal-soft px-2 py-0.5 text-[10px] font-bold text-signal">
                      <Star className="size-2.5 fill-current" />
                      {item.conversionRate}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-[16.5px] font-bold text-ink">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-border/70 pt-3 text-[11.5px] text-ink/85">
                    {item.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2">
                        <Check className="size-3 text-signal shrink-0" strokeWidth={3} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Action Bar */}
                  <div className="mt-auto pt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewModalItem(item)}
                      className="flex-1 cursor-pointer rounded-full border border-border bg-surface-2/80 py-2 text-center text-xs font-semibold text-ink transition-colors hover:bg-surface-2"
                    >
                      Inspect
                    </button>
                    <button
                      type="button"
                      onClick={open}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-xs font-bold text-primary-foreground shadow-xs transition-transform hover:-translate-y-0.5"
                    >
                      <span>Build This Free</span>
                      <ArrowRight className="size-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Pill and CTA */}
        <div className="mt-14 flex flex-col items-center text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-border bg-card p-4 shadow-sm sm:gap-4 sm:px-6">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <span className="grid size-5 place-items-center rounded-full bg-signal-soft text-signal">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span>Don't see your specific trade?</span>
            </div>
            <span className="hidden sm:inline text-border">·</span>
            <p className="text-[12.5px] text-muted-foreground">
              We design custom sites for any local service, medical clinic, or trade business.
            </p>
            <button
              type="button"
              onClick={open}
              className="cursor-pointer font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:text-primary/80 text-[12.5px]"
            >
              Request your custom design →
            </button>
          </div>

          <div className="mt-8">
            <PrimaryCta
              size="lg"
              main="Claim My Free Website"
              sub="Pick any template or start from scratch with $0 upfront"
              onClick={open}
            />
          </div>
        </div>
      </div>

      {/* Interactive Template Preview Modal */}
      {previewModalItem ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[24px] border border-border bg-card shadow-2xl">
            {/* Modal Browser Chrome Header */}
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

            {/* Modal Body: Simulated Full Website Preview */}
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
                  {previewModalItem.conversionRate}
                </span>
              </div>

              {/* Simulated Hero Section */}
              <div className="mt-6 rounded-2xl border border-border/80 bg-surface-2/60 p-6 sm:p-8">
                <div className="max-w-xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    <Sparkles className="size-3" />
                    Built to rank #1 locally on Google
                  </span>
                  <h4 className="mt-3 font-display text-xl sm:text-2xl font-extrabold leading-snug text-ink">
                    {previewModalItem.mockup.heroTitle}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {previewModalItem.mockup.heroSubtitle}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewModalItem(null);
                        open();
                      }}
                      className="rounded-full bg-primary px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-90"
                    >
                      {previewModalItem.mockup.ctaText}
                    </button>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <PhoneCall className="size-3.5 text-signal" />
                      Direct Click-to-Call Enabled
                    </span>
                  </div>
                </div>
              </div>

              {/* Included Conversion Features List */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {previewModalItem.features.map((f, i) => (
                  <div key={i} className="rounded-xl border border-border bg-card p-3.5">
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

            {/* Modal Bottom CTA Bar */}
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2 text-xs font-bold text-white hover:opacity-90"
                >
                  <span>Claim This Site Free</span>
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
