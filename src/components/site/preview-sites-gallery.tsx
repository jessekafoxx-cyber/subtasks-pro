import { useState } from "react";

import { ArrowRight, Check, ChevronDown, Globe, Search, Smartphone } from "lucide-react";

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
    id: "plumbing",
    name: "Brightwell Plumbing",
    domain: "brightwellplumbing.com",
    category: "Home Services & Trades",
    categoryTag: "Plumbing · Drains · Repairs",
    description:
      "Emergency-first layout with a sticky call bar, flat-rate pricing and same-day dispatch messaging.",
    highlight: "Click-to-call",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8924ea573a049f43a/01-plumbing-brightwell.png",
    imageAlt: "Full page mockup of the Brightwell Plumbing website",
  },
  {
    id: "medspa",
    name: "Maison Glow Med Spa",
    domain: "maisonglow.com",
    category: "Salons & Wellness",
    categoryTag: "Medspa · Aesthetics · Skin",
    description:
      "Soft editorial treatment menu, practitioner profiles and a new-client offer that books into your calendar.",
    highlight: "Booking",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8261c75039a38914d/02-med-spa-maison-glow.png",
    imageAlt: "Full page mockup of the Maison Glow med spa website",
  },
  {
    id: "bakery",
    name: "Corner Crumb Bakery",
    domain: "cornercrumb.com",
    category: "Food & Drink",
    categoryTag: "Bakery · Cakes · Pre-order",
    description:
      "Warm, appetite-led layout with a daily menu, custom cake enquiries and pre-order pickup times.",
    highlight: "Pre-orders",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c808b5b4cd19f5caf3/03-bakery-corner-crumb.png",
    imageAlt: "Full page mockup of the Corner Crumb Bakery website",
  },
  {
    id: "landscaping",
    name: "Greenline Landscaping",
    domain: "greenlinelandscaping.com",
    category: "Home Services & Trades",
    categoryTag: "Landscaping · Lawn · Design",
    description:
      "Project-led gallery with seasonal service packages and a fast quote request form.",
    highlight: "Quotes",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c896391cdf194d5598/04-landscaping-greenline.png",
    imageAlt: "Full page mockup of the Greenline Landscaping website",
  },
  {
    id: "fencing",
    name: "Ironwood Fencing",
    domain: "ironwoodfencing.com",
    category: "Home Services & Trades",
    categoryTag: "Fencing · Gates · Install",
    description:
      "Material comparison blocks, finished-work gallery and a per-foot estimate request.",
    highlight: "Estimates",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c896391cdf194d55a3/05-fencing-ironwood.png",
    imageAlt: "Full page mockup of the Ironwood Fencing website",
  },
  {
    id: "roofing",
    name: "Summit Roofing",
    domain: "summitroofing.com",
    category: "Home Services & Trades",
    categoryTag: "Roofing · Storm · Inspections",
    description:
      "Insurance-claim friendly structure with inspection booking and licence badges up top.",
    highlight: "Inspections",
    image: "https://files.leadconnectorhq.com/file/6b23d3c86d7ec56cae462b04/06-roofing-summit.png",
    imageAlt: "Full page mockup of the Summit Roofing website",
  },
  {
    id: "detailing",
    name: "Gloss Theory Detailing",
    domain: "glosstheory.com",
    category: "Auto & Mobile",
    categoryTag: "Detailing · Ceramic · Wraps",
    description:
      "High-contrast dark layout with package tiers, before/after gallery and instant quote form.",
    highlight: "Quote form",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca08b5b4cd19f5cb13/07-car-detailing-gloss-theory.png",
    imageAlt: "Full page mockup of the Gloss Theory car detailing website",
  },
  {
    id: "mobile-mechanic",
    name: "Driveway Doc Mobile Mechanic",
    domain: "drivewaydoc.com",
    category: "Auto & Mobile",
    categoryTag: "Mobile mechanic · Diagnostics",
    description:
      "We-come-to-you positioning with service-area map, call bar and same-day availability.",
    highlight: "Call bar",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca96391cdf194d55e8/08-mobile-mechanic-driveway-doc.png",
    imageAlt: "Full page mockup of the Driveway Doc mobile mechanic website",
  },
  {
    id: "boba",
    name: "Pearl Pop Boba",
    domain: "pearlpop.com",
    category: "Food & Drink",
    categoryTag: "Boba · Cafe · Order ahead",
    description:
      "Playful menu grid with customisation options, loyalty signup and order-ahead pickup.",
    highlight: "Order ahead",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca924ea573a049f49d/09-boba-tea-pearl-pop.png",
    imageAlt: "Full page mockup of the Pearl Pop boba tea website",
  },
  {
    id: "siding",
    name: "Clearwall Siding",
    domain: "clearwallsiding.com",
    category: "Home Services & Trades",
    categoryTag: "Siding · Exteriors · Windows",
    description:
      "Before/after transformations with colour options and a free measure-and-quote flow.",
    highlight: "Free measure",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca924ea573a049f4a8/10-siding-clearwall.png",
    imageAlt: "Full page mockup of the Clearwall Siding website",
  },
  {
    id: "nails",
    name: "Tip & Tint Nails",
    domain: "tipandtint.com",
    category: "Salons & Wellness",
    categoryTag: "Nails · Gel X · Beauty",
    description: "Look-book gallery with a live service menu and online appointment booking.",
    highlight: "Booking",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca96391cdf194d55f8/11-gel-x-nails-tip-and-tint.png",
    imageAlt: "Full page mockup of the Tip & Tint nail salon website",
  },
  {
    id: "coffee",
    name: "Daybreak Coffee",
    domain: "daybreakcoffee.com",
    category: "Food & Drink",
    categoryTag: "Coffee · Cafe · Catering",
    description:
      "Neighbourhood cafe layout with hours, menu, catering enquiries and a loyalty signup.",
    highlight: "Catering",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cabb6d5c71791c60df/12-coffee-shop-daybreak.png",
    imageAlt: "Full page mockup of the Daybreak Coffee website",
  },
  {
    id: "pressure-washing",
    name: "Rinse Republic Pressure Washing",
    domain: "rinserepublic.com",
    category: "Home Services & Trades",
    categoryTag: "Pressure washing · Soft wash",
    description:
      "Bold before/after proof up top with driveways, decks and commercial packages priced clearly.",
    highlight: "Before/after",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb08b5b4cd19f5cb3b/13-pressure-washing-rinse-republic.png",
    imageAlt: "Full page mockup of the Rinse Republic pressure washing website",
  },
  {
    id: "hvac",
    name: "Comfortcraft HVAC",
    domain: "comfortcrafthvac.com",
    category: "Home Services & Trades",
    categoryTag: "HVAC · Heating · Cooling",
    description:
      "Seasonal offers, maintenance plans and a 24/7 emergency call path that fills the phone.",
    highlight: "24/7",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb96391cdf194d5618/14-hvac-comfortcraft.png",
    imageAlt: "Full page mockup of the Comfortcraft HVAC website",
  },
  {
    id: "barber",
    name: "Fade & Co. Barbershop",
    domain: "fadeandco.com",
    category: "Salons & Wellness",
    categoryTag: "Barber · Fades · Grooming",
    description:
      "Sharp, confident layout with a price list, chair availability and instant booking.",
    highlight: "Booking",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb646821a5b9dc38fa/15-barber-fade-and-co.png",
    imageAlt: "Full page mockup of the Fade & Co. barbershop website",
  },
  {
    id: "dog-grooming",
    name: "Sudsy Paws Dog Grooming",
    domain: "sudsypaws.com",
    category: "Salons & Wellness",
    categoryTag: "Grooming · Dogs · Daycare",
    description:
      "Friendly, trust-first layout with groom packages, before/after photos and online booking.",
    highlight: "Booking",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb261c75039a3891df/16-dog-grooming-sudsy-paws.png",
    imageAlt: "Full page mockup of the Sudsy Paws dog grooming website",
  },
  {
    id: "house-cleaning",
    name: "Tidy Nest House Cleaning",
    domain: "tidynest.com",
    category: "Home Services & Trades",
    categoryTag: "Cleaning · Recurring · Move-out",
    description: "Flat-rate cleaning packages, checklist proof and a recurring-plan booking form.",
    highlight: "Recurring",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cbf58d5b79e4f5e104/17-house-cleaning-tidy-nest.png",
    imageAlt: "Full page mockup of the Tidy Nest house cleaning website",
  },
  {
    id: "electrician",
    name: "Voltline Electric",
    domain: "voltlineelectric.com",
    category: "Home Services & Trades",
    categoryTag: "Electrician · Panels · EV",
    description:
      "Licensed-and-insured credibility with service cards, EV charger installs and a call bar.",
    highlight: "Licensed",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb261c75039a3891ef/18-electrician-voltline.png",
    imageAlt: "Full page mockup of the Voltline Electric website",
  },
  {
    id: "junk-removal",
    name: "Haul Pals Junk Removal",
    domain: "haulpals.com",
    category: "Home Services & Trades",
    categoryTag: "Junk removal · Hauling · Cleanouts",
    description: "Same-day pickup messaging with load-size pricing and a photo-quote request.",
    highlight: "Same-day",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cd924ea573a049f522/19-junk-removal-haul-pals.png",
    imageAlt: "Full page mockup of the Haul Pals junk removal website",
  },
  {
    id: "pest-control",
    name: "Shieldline Pest Control",
    domain: "shieldlinepest.com",
    category: "Home Services & Trades",
    categoryTag: "Pest control · Termites · Rodents",
    description: "Treatment plans, guarantee badges and a fast inspection booking flow.",
    highlight: "Guarantee",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cdbb6d5c71791c6125/20-pest-control-shieldline.png",
    imageAlt: "Full page mockup of the Shieldline Pest Control website",
  },
  {
    id: "gut-health",
    name: "Rooted Gut Health Coaching",
    domain: "rootedguthealth.com",
    category: "Medical & Health",
    categoryTag: "Coaching · Gut health · Programs",
    description:
      "Program-led coaching page with client results, an intake quiz and a discovery call booking.",
    highlight: "Discovery call",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cd89f2be4e33e14e25/21-gut-health-coach-rooted.png",
    imageAlt: "Full page mockup of the Rooted Gut Health coaching website",
  },
  {
    id: "home-care",
    name: "Kindred Care Home Care",
    domain: "kindredcare.com",
    category: "Community & Care",
    categoryTag: "Home care · Seniors · Families",
    description:
      "Reassuring, family-first layout with care levels, caregiver trust signals and a consult request.",
    highlight: "Consult",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cd08b5b4cd19f5cba7/22-home-care-kindred-care.png",
    imageAlt: "Full page mockup of the Kindred Care home care website",
  },
  {
    id: "dental",
    name: "Lumi Dental",
    domain: "lumidental.com",
    category: "Medical & Health",
    categoryTag: "Dental · Cosmetic · Family",
    description:
      "Calm, credible clinic layout with treatment breakdowns, insurance info and online booking.",
    highlight: "Booking",
    image: "https://files.leadconnectorhq.com/file/6b23d3cd08b5b4cd19f5cbb3/23-dental-lumi.png",
    imageAlt: "Full page mockup of the Lumi Dental website",
  },
  {
    id: "nonprofit",
    name: "Open Table Collective",
    domain: "opentablecollective.org",
    category: "Community & Care",
    categoryTag: "Nonprofit · Donations · Volunteers",
    description:
      "Mission-first storytelling with donation tiers, volunteer signup and impact numbers.",
    highlight: "Donations",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cd261c75039a389233/24-nonprofit-open-table-collective.png",
    imageAlt: "Full page mockup of the Open Table Collective nonprofit website",
  },
  {
    id: "daycare",
    name: "Little Acorn Daycare",
    domain: "littleacorndaycare.com",
    category: "Community & Care",
    categoryTag: "Daycare · Preschool · Enrolment",
    description:
      "Warm, parent-focused layout with daily routine, safety credentials and a tour request form.",
    highlight: "Tour request",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ce08b5b4cd19f5cbc7/25-daycare-little-acorn.png",
    imageAlt: "Full page mockup of the Little Acorn daycare website",
  },
  {
    id: "chiropractor",
    name: "Align Chiropractic",
    domain: "alignchiropractic.com",
    category: "Medical & Health",
    categoryTag: "Chiropractic · Pain · Wellness",
    description:
      "Condition-based sections, new-patient offer and a same-week appointment booking flow.",
    highlight: "New patient",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ce89f2be4e33e14e47/26-chiropractor-align.png",
    imageAlt: "Full page mockup of the Align Chiropractic website",
  },
];

const CATEGORIES = [
  "All Templates",
  "Home Services & Trades",
  "Medical & Health",
  "Salons & Wellness",
  "Food & Drink",
  "Auto & Mobile",
  "Community & Care",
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

const PAGE_SIZE = 8; // two rows of four, revealed a batch at a time

export function PreviewSitesGallery() {
  const { open } = useBuildForm();
  const [activeCategory, setActiveCategory] = useState("All Templates");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredTemplates =
    activeCategory === "All Templates"
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory);

  const visibleTemplates = filteredTemplates.slice(0, visibleCount);
  const remaining = filteredTemplates.length - visibleTemplates.length;
  const canCollapse = filteredTemplates.length > PAGE_SIZE && visibleCount > PAGE_SIZE;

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
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(PAGE_SIZE);
                }}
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
        <div className="mt-9 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {visibleTemplates.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col overflow-hidden rounded-[18px] border border-border bg-card soft-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_24px_50px_-20px_rgba(0,0,0,0.12)]"
            >
              {/* browser chrome */}
              <div className="flex items-center gap-1 border-b border-border/70 bg-surface-2 px-2.5 py-1.5">
                <span className="size-1.5 rounded-full bg-ink/15" />
                <span className="size-1.5 rounded-full bg-ink/15" />
                <span className="size-1.5 rounded-full bg-ink/15" />
                <span className="ml-1.5 truncate rounded-full bg-card px-2 py-[2px] font-mono text-[9px] text-muted-foreground">
                  {item.domain}
                </span>
              </div>

              {/* the actual site mockup — top of page, scrolls on hover */}
              <div className="relative h-[300px] w-full overflow-hidden bg-surface-2 sm:h-[340px]">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  width={1280}
                  height={2800}
                  loading="lazy"
                  className="absolute inset-x-0 top-0 block h-auto w-full transition-transform duration-[9000ms] ease-linear group-hover:translate-y-[calc(-100%+300px)] sm:group-hover:translate-y-[calc(-100%+340px)]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card/70 to-transparent" />
                <span className="mono-label absolute bottom-2.5 left-2.5 rounded-full bg-ink/85 px-2 py-[3px] text-[8.5px] text-ink-foreground backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-0">
                  {item.categoryTag}
                </span>
                <span className="pointer-events-none absolute inset-x-0 bottom-2.5 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1 rounded-full bg-card/95 px-3 py-1 text-[10.5px] font-bold text-ink shadow-md backdrop-blur-sm">
                    Claim free website <ArrowRight className="size-2.5" />
                  </span>
                </span>
              </div>

              {/* Card content */}
              <div className="flex flex-1 flex-col p-3.5">
                <h3 className="font-display text-[14px] font-bold leading-snug text-ink">
                  {item.name}
                </h3>

                <div className="mt-auto pt-3">
                  <button
                    type="button"
                    onClick={open}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-[11.5px] font-bold text-primary-foreground shadow-xs transition-transform hover:-translate-y-0.5"
                  >
                    <span>Claim Free Website</span>
                    <ArrowRight className="size-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See more — reveals the next batch of 8, never everything at once */}
        {filteredTemplates.length > PAGE_SIZE && (
          <div className="mt-8 flex flex-col items-center gap-2.5">
            {remaining > 0 ? (
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-[12.5px] font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                <span>See more templates</span>
                <ChevronDown className="size-3.5" />
              </button>
            ) : (
              canCollapse && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(PAGE_SIZE)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-[12.5px] font-bold text-ink shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
                >
                  <span>Show fewer templates</span>
                  <ChevronDown className="size-3.5 rotate-180" />
                </button>
              )
            )}
            <p className="text-[11.5px] text-muted-foreground">
              Showing {visibleTemplates.length} of {filteredTemplates.length} — every one is free to
              claim
            </p>
          </div>
        )}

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
