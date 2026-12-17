import { useState } from "react";

import { ArrowRight, Check, Globe, Search, Smartphone, Star } from "lucide-react";

import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { PrimaryCta } from "./ui-bits";

interface TemplateItem {
  id: string;
  name: string;
  brand: string;
  domain: string;
  city: string;
  phone: string;
  category: string;
  categoryTag: string;
  description: string;
  exclusive?: boolean;
  photo: string;
  photoAlt: string;
  highlight: string;
  services: { name: string; price: string }[];
  testimonial: { quote: string; author: string };
  ctaBand: string;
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
    domain: "aurahealth.com",
    city: "Austin, TX",
    phone: "(512) 555-0148",
    category: "Medical & Health",
    categoryTag: "Clinics · Wellness · Dental",
    description:
      "A calm, credible clinic layout with appointment booking, service breakdowns and a click-to-call bar for urgent enquiries.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/d49762e6-5513-46ff-84e4-aa1755ee6ffc.png",
    photoAlt: "Doctor speaking with a patient in a bright modern clinic reception",
    highlight: "Booking",
    services: [
      { name: "New patient consult", price: "$0" },
      { name: "Annual wellness exam", price: "$149" },
      { name: "Specialist referral", price: "Included" },
    ],
    testimonial: {
      quote: "Booked a same-week appointment in under a minute. The whole team felt warm.",
      author: "Dana R., patient",
    },
    ctaBand: "Accepting new patients this month",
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
    domain: "apexstudio.com",
    city: "Scottsdale, AZ",
    phone: "(480) 555-0119",
    category: "Auto & High-End Trade",
    categoryTag: "Detailing · Wraps · Custom",
    description:
      "A high-contrast dark layout for premium automotive work, with package tiers, a before/after gallery and an instant quote form.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/b52cc8d8-df69-4b77-b636-c64eefee4dcb.png",
    photoAlt: "Detailer polishing the hood of a luxury car in a dark studio",
    highlight: "Quote form",
    services: [
      { name: "Ceramic coating", price: "$1,200" },
      { name: "Paint correction", price: "$650" },
      { name: "Full interior detail", price: "$320" },
    ],
    testimonial: {
      quote: "The quote came back in minutes and the finish is better than the showroom.",
      author: "Marcus T., client",
    },
    ctaBand: "Two build slots left this month",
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
    domain: "homedibuild.com",
    city: "Denver, CO",
    phone: "(303) 555-0172",
    category: "Contractor & Real Estate",
    categoryTag: "Builders · Remodel · Roofing",
    description:
      "An architectural portfolio layout built for big-ticket contracts — project gallery, licence and insurance badges, and a site-visit booking form.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/469ea418-9999-4272-8032-33b6114d26dd.png",
    photoAlt: "Modern custom-built home exterior at golden hour",
    highlight: "Estimates",
    services: [
      { name: "Custom home build", price: "From $420k" },
      { name: "Full remodel", price: "From $85k" },
      { name: "Roof replacement", price: "From $14k" },
    ],
    testimonial: {
      quote: "Fixed price, fixed date, and they walked us through every stage on site.",
      author: "The Alvarez family",
    },
    ctaBand: "Free on-site estimate this week",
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
    domain: "elysianmedspa.com",
    city: "Nashville, TN",
    phone: "(615) 555-0164",
    category: "Salons & Wellness",
    categoryTag: "Aesthetics · Medspa · Salon",
    description:
      "A soft, editorial aesthetic layout with a treatment menu, practitioner profiles and a new-client offer that books straight into your calendar.",
    exclusive: true,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/45364149-4383-4bdf-8ad8-2d4e3d5ede58.png",
    photoAlt: "Serene minimalist medspa treatment room in blush and cream tones",
    highlight: "Booking",
    services: [
      { name: "Signature facial", price: "$185" },
      { name: "Botox & fillers", price: "From $240" },
      { name: "Laser resurfacing", price: "From $420" },
    ],
    testimonial: {
      quote: "Subtle, natural results — and the booking flow took me ten seconds.",
      author: "Priya S., client",
    },
    ctaBand: "New client offer: 20% off your first visit",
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
    domain: "proflowplumbing.com",
    city: "Phoenix, AZ",
    phone: "(602) 555-0193",
    category: "Home Services & Trades",
    categoryTag: "HVAC · Plumbing · Electric",
    description:
      "A high-urgency service layout with a sticky call button, flat-rate pricing breakdown and same-day dispatch messaging that fills the phone.",
    exclusive: false,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/67ec1331-b9e6-48e9-88c4-dae6189a8a2d.png",
    photoAlt: "Plumber working under a kitchen sink in a bright home",
    highlight: "Click-to-call",
    services: [
      { name: "Drain cleaning", price: "$189 flat" },
      { name: "Water heater swap", price: "$1,450" },
      { name: "Emergency callout", price: "$0 fee" },
    ],
    testimonial: {
      quote: "Called at 9pm, fixed by 10. Price was exactly what the site said.",
      author: "Jordan M., homeowner",
    },
    ctaBand: "Same-day dispatch · No overtime charges",
    mockup: {
      heroTitle: "Emergency 24/7 Local Plumbing & Drain Cleaning",
      heroSubtitle: "No overtime charges on weekends. Licensed master plumbers at your door.",
      ctaText: "Call (602) 555-0193",
      badges: ["Same-Day Service", "No Dispatch Fee", "Upfront Pricing"],
    },
  },
  {
    id: "dining",
    name: "The Heritage Table & Private Dining",
    brand: "Heritage",
    domain: "heritagetable.com",
    city: "Charleston, SC",
    phone: "(843) 555-0127",
    category: "Restaurants & Hospitality",
    categoryTag: "Dining · Bistro · Catering",
    description:
      "A rich editorial food layout with a live seasonal menu, table reservations and a private-event enquiry flow for larger bookings.",
    exclusive: false,
    photo:
      "https://vibe.filesafe.space/1797476885073986380/assets/7a3e5901-e0a4-478a-b8a5-94a77d545302.png",
    photoAlt: "Warm candlelit bistro interior with a plated dish in the foreground",
    highlight: "Reservations",
    services: [
      { name: "Chef's tasting menu", price: "$95" },
      { name: "Sunday supper", price: "$58" },
      { name: "Private dining", price: "Enquire" },
    ],
    testimonial: {
      quote: "Booked the private room for twelve in one go. Zero back and forth.",
      author: "Elena K., guest",
    },
    ctaBand: "Tables open for this weekend",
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

/** A full local-business page rendered small — the actual site visual, no pop-up. */
function SiteMockup({ item }: { item: TemplateItem }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-2">
      {/* browser chrome */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center gap-1.5 border-b border-border/60 bg-card/95 px-2.5 py-1.5 backdrop-blur">
        <span className="size-1.5 rounded-full bg-ink/15" />
        <span className="size-1.5 rounded-full bg-ink/15" />
        <span className="size-1.5 rounded-full bg-ink/15" />
        <span className="ml-1 truncate rounded-full bg-surface-2 px-2 py-[2px] font-mono text-[6.5px] text-muted-foreground">
          {item.domain}
        </span>
      </div>

      {/* the page itself — the whole site visible at a glance */}
      <div className="absolute inset-x-0 bottom-0 top-[23px] overflow-hidden">
        <div>
          {/* site nav */}
          <div className="flex items-center justify-between px-3 py-2">
            <span className="font-display text-[8.5px] font-extrabold tracking-tight text-ink">
              {item.brand}
            </span>
            <div className="flex items-center gap-2 text-[6px] font-medium text-ink/45">
              <span>Services</span>
              <span>About</span>
              <span>Reviews</span>
            </div>
            <span className="rounded-full bg-ink px-2 py-[3px] text-[6px] font-bold text-ink-foreground">
              {item.mockup.ctaText}
            </span>
          </div>

          {/* hero */}
          <div className="relative mx-2 overflow-hidden rounded-md">
            <img
              src={item.photo}
              alt={item.photoAlt}
              loading="lazy"
              className="h-[128px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/45 to-black/5" />
            <div className="absolute inset-x-0 bottom-0 p-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-1.5 py-[2px] text-[5.5px] font-semibold uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm">
                {item.city}
              </span>
              <p className="mt-1 line-clamp-2 text-[9.5px] font-extrabold leading-[1.15] tracking-tight text-white">
                {item.mockup.heroTitle}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[6px] leading-snug text-white/70">
                {item.mockup.heroSubtitle}
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="rounded-full bg-white px-2 py-[3px] text-[6px] font-bold text-black">
                  {item.mockup.ctaText}
                </span>
                <span className="rounded-full border border-white/35 px-2 py-[3px] text-[6px] font-semibold text-white/85">
                  See pricing
                </span>
              </div>
            </div>
          </div>

          {/* trust strip */}
          <div className="grid grid-cols-3 gap-1 px-2 py-1.5">
            {item.mockup.badges.map((badge) => (
              <div
                key={badge}
                className="truncate rounded border border-border/70 bg-surface-2 px-1 py-[3px] text-center text-[5.5px] font-semibold text-ink/60"
              >
                {badge}
              </div>
            ))}
          </div>

          {/* services */}
          <div className="px-2.5 pb-2">
            <p className="text-[5.5px] font-extrabold uppercase tracking-[0.16em] text-primary">
              Services
            </p>
            <div className="mt-1 space-y-1">
              {item.services.map((service) => (
                <div
                  key={service.name}
                  className="flex items-center justify-between rounded border border-border/60 px-1.5 py-1"
                >
                  <span className="truncate text-[6.5px] font-semibold text-ink">
                    {service.name}
                  </span>
                  <span className="shrink-0 text-[6px] font-bold text-signal">{service.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* proof */}
          <div className="mx-2 mb-1.5 rounded-md bg-surface-2 p-1.5">
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-[5px] fill-signal text-signal" />
              ))}
            </div>
            <p className="mt-1 text-[6px] leading-snug text-ink/75">“{item.testimonial.quote}”</p>
            <p className="mt-1 text-[5.5px] font-semibold text-ink/45">
              — {item.testimonial.author}
            </p>
          </div>

          {/* cta band */}
          <div className="bg-ink px-2.5 py-1.5 text-center">
            <p className="text-[7px] font-extrabold tracking-tight text-ink-foreground">
              {item.ctaBand}
            </p>
            <span className="mt-1 inline-block rounded-full bg-primary px-2.5 py-[3px] text-[6px] font-bold text-primary-foreground">
              {item.mockup.ctaText}
            </span>
          </div>

          {/* footer */}
          <div className="flex items-center justify-between bg-card px-2.5 py-1.5">
            <span className="text-[6px] font-extrabold text-ink/70">{item.brand}</span>
            <span className="text-[5.5px] text-ink/40">
              {item.phone} · {item.city}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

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

        {/* Template showcase grid */}
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTemplates.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border border-border bg-card soft-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.12)]"
            >
              <SiteMockup item={item} />

              {/* Card content */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="mono-label truncate text-[9px] text-primary">
                    {item.categoryTag}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-signal-soft px-2 py-0.5 text-[10px] font-bold text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                    {item.highlight}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-[16px] font-bold text-ink">{item.name}</h3>

                <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted-foreground">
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
