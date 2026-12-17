import { Sparkles, Star, Users } from "lucide-react";

import { useBuildForm } from "./build-form";
import { Marquee } from "./marquee";
import { RotatingWord } from "./rotating-word";
import { PrimaryCta, StepPills } from "./ui-bits";

const UNLIMITED_WORDS = ["Websites", "Agents", "Apps", "Pages", "Funnels", "AI Agents"];

const TRADES = [
  "Plumbers",
  "Salons & spas",
  "Dentists",
  "Roofers",
  "Realtors",
  "Cafés",
  "Landscapers",
  "Gyms",
  "Electricians",
  "Clinics",
  "Photographers",
  "Cleaners",
];

interface HeroMockup {
  id: string;
  name: string;
  domain: string;
  trade: string;
  image: string;
}

const HERO_MOCKUPS: HeroMockup[] = [
  {
    id: "plumbing",
    name: "Brightwell Plumbing",
    domain: "brightwellplumbing.com",
    trade: "Plumbing & Drains",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8924ea573a049f43a/01-plumbing-brightwell.png",
  },
  {
    id: "medspa",
    name: "Maison Glow Med Spa",
    domain: "maisonglow.com",
    trade: "Medspa & Aesthetics",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8261c75039a38914d/02-med-spa-maison-glow.png",
  },
  {
    id: "hvac",
    name: "Comfortcraft HVAC",
    domain: "comfortcrafthvac.com",
    trade: "HVAC & Heating",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb96391cdf194d5618/14-hvac-comfortcraft.png",
  },
  {
    id: "bakery",
    name: "Corner Crumb Bakery",
    domain: "cornercrumb.com",
    trade: "Bakery & Cafe",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c808b5b4cd19f5caf3/03-bakery-corner-crumb.png",
  },
  {
    id: "dental",
    name: "Lumi Dental",
    domain: "lumidental.com",
    trade: "Dental Clinic",
    image: "https://files.leadconnectorhq.com/file/6b23d3cd08b5b4cd19f5cbb3/23-dental-lumi.png",
  },
  {
    id: "daycare",
    name: "Little Acorn Daycare",
    domain: "littleacorndaycare.com",
    trade: "Preschool & Daycare",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ce08b5b4cd19f5cbc7/25-daycare-little-acorn.png",
  },
  {
    id: "detailing",
    name: "Gloss Theory Detailing",
    domain: "glosstheory.com",
    trade: "Auto Detailing & Ceramic",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca08b5b4cd19f5cb13/07-car-detailing-gloss-theory.png",
  },
  {
    id: "roofing",
    name: "Summit Roofing",
    domain: "summitroofing.com",
    trade: "Roofing Contractor",
    image: "https://files.leadconnectorhq.com/file/6b23d3c86d7ec56cae462b04/06-roofing-summit.png",
  },
];

function ClaudeLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-label="Claude" fill="#D97757">
      <path d="M12 2.5a1.2 1.2 0 0 1 1.2 1.2v3.66l2.588-2.588a1.2 1.2 0 1 1 1.697 1.697L14.897 9.06h3.66a1.2 1.2 0 1 1 0 2.4h-3.66l2.588 2.588a1.2 1.2 0 1 1-1.697 1.697L13.2 13.158v3.66a1.2 1.2 0 1 1-2.4 0v-3.66l-2.588 2.588a1.2 1.2 0 1 1-1.697-1.697L9.103 11.46H5.443a1.2 1.2 0 1 1 0-2.4h3.66L6.515 6.471A1.2 1.2 0 0 1 8.212 4.774L10.8 7.362V3.7A1.2 1.2 0 0 1 12 2.5z" />
    </svg>
  );
}

function ChatGptLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-6 shrink-0 text-ink"
      fill="currentColor"
      aria-label="ChatGPT"
    >
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 8.487a4.47 4.47 0 0 1 2.342-1.974V12.1a.78.78 0 0 0 .39.682l5.82 3.36-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 8.487zm16.597 3.855l-5.833-3.387L15.119 7.78a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.674 8.105v-5.659a.79.79 0 0 0-.409-.675zm2.015-3.018l-.14-.085-4.773-2.782a.776.776 0 0 0-.785 0L9.409 9.83V7.493a.088.088 0 0 1 .038-.067l4.842-2.796a4.5 4.5 0 0 1 6.66 4.02zM12 13.562l-2.613-1.508 2.613-1.508 2.613 1.508z" />
    </svg>
  );
}

function ViktorLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-label="Viktor" fill="none">
      <defs>
        <linearGradient
          id="viktorGradient"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#6D28D9" />
          <stop offset="0.55" stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="#0F172A" />
      <path d="M6.2 6.5L12 18L17.8 6.5H14.8L12 12.5L9.2 6.5H6.2Z" fill="url(#viktorGradient)" />
      <circle cx="12" cy="7.2" r="1.3" fill="#38BDF8" />
    </svg>
  );
}

export function Hero() {
  const { open } = useBuildForm();

  return (
    <section id="top" className="hero-wash relative overflow-hidden">
      {/* Background grid overlay matching the design */}
      <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-16 lg:pb-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Hero Copy + Actions + AI Tool Stack */}
          <div className="text-left lg:col-span-7">
            <div className="rise-in inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/85 px-3.5 py-1.5 shadow-[0_8px_24px_-20px_oklch(0.5_0.222_293.5/0.6)] backdrop-blur-sm">
              <Sparkles className="size-3.5 text-primary" strokeWidth={2.4} />
              <span className="text-[11.5px] font-medium tracking-tight text-ink/80 sm:text-[12px]">
                Built Specifically For Local Businesses ·{" "}
                <span className="font-semibold text-primary">$50/mo</span> unlimited pages
              </span>
            </div>

            <h1 className="display-tight mt-6 text-[clamp(2.3rem,4.5vw,4.1rem)] text-balance text-ink">
              We'll Build Your Website{" "}
              <span className="serif-accent text-primary underline decoration-primary/30 decoration-2 underline-offset-4">
                For Free.
              </span>
              <br /> Then Get Unlimited{" "}
              <RotatingWord
                words={UNLIMITED_WORDS}
                wordClassName="serif-accent text-ink underline decoration-primary/25 decoration-2 underline-offset-4"
              />{" "}
              For Just <span className="font-bold text-signal">$50/Month.</span>
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground text-pretty sm:text-[16.5px]">
              Get your custom, conversion-ready website designed, built, and live in 48–72 hours at
              $0 initial cost. Keep it running, secure, and launch unlimited additional pages or
              updates whenever you need for just $50/mo.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <PrimaryCta size="lg" main="Claim My Free Website" onClick={open} />
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3.5 py-2 backdrop-blur-sm shadow-2xs">
                <span className="relative flex size-2 items-center justify-center">
                  <span className="pulse-dot absolute size-2 rounded-full bg-signal" />
                  <span className="size-1 rounded-full bg-signal" />
                </span>
                <span className="text-[11.5px] font-medium text-muted-foreground">
                  Free builds limited this month
                </span>
              </div>
            </div>

            {/* Step pills */}
            <div className="mt-4">
              <StepPills />
            </div>

            {/* Reviews / Proof line */}
            <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-border/60 pt-5 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="flex items-center text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <span className="font-bold text-ink">5.0</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="size-4 text-primary" />
                <span className="text-[12.5px] font-medium text-ink/90">
                  100% custom local designs
                </span>
              </div>
            </div>

            {/* Compatible With / AI Tool Stack header & tiles */}
            <div className="mt-8">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                <span>Compatible With</span>
                <span className="h-px w-8 bg-border" />
                <span className="text-[10px] font-medium tracking-normal text-muted-foreground/80 normal-case">
                  Connect your favorite AI tools
                </span>
              </div>

              <div className="mt-3.5 flex items-center gap-3">
                {/* Claude */}
                <div
                  title="Claude by Anthropic"
                  className="group relative inline-flex h-12 items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                >
                  <ClaudeLogo />
                  <div className="flex flex-col text-left">
                    <span className="text-[12.5px] font-bold leading-none text-ink">Claude</span>
                    <span className="mt-0.5 text-[10px] text-muted-foreground">Anthropic</span>
                  </div>
                </div>

                {/* ChatGPT */}
                <div
                  title="ChatGPT by OpenAI"
                  className="group relative inline-flex h-12 items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                >
                  <ChatGptLogo />
                  <div className="flex flex-col text-left">
                    <span className="text-[12.5px] font-bold leading-none text-ink">ChatGPT</span>
                    <span className="mt-0.5 text-[10px] text-muted-foreground">OpenAI</span>
                  </div>
                </div>

                {/* Viktor */}
                <div
                  title="Viktor AI"
                  className="group relative inline-flex h-12 items-center gap-2.5 rounded-xl border border-border bg-card px-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-sm"
                >
                  <ViktorLogo />
                  <div className="flex flex-col text-left">
                    <span className="text-[12.5px] font-bold leading-none text-ink">Viktor</span>
                    <span className="mt-0.5 text-[10px] text-muted-foreground">AI Platform</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Continuous Vertical Scroll Carousel with Top/Bottom Gradient Fades */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[460px] h-[540px] sm:h-[620px] overflow-hidden rounded-2xl hero-fade-y">
              {/* Vertical scrolling marquee */}
              <div className="marquee-vertical flex flex-col gap-4 py-2">
                {[...HERO_MOCKUPS, ...HERO_MOCKUPS].map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="group overflow-hidden rounded-xl border border-border/80 bg-card shadow-[0_12px_32px_-16px_rgba(10,12,40,0.18)] transition-all hover:border-primary/40"
                  >
                    {/* Browser chrome */}
                    <div className="flex items-center justify-between border-b border-border/70 bg-surface-2 px-3 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-ink/20" />
                        <span className="size-2 rounded-full bg-ink/20" />
                        <span className="size-2 rounded-full bg-ink/20" />
                      </div>
                      <span className="truncate rounded-full bg-card px-2.5 py-0.5 font-mono text-[9.5px] text-muted-foreground">
                        {item.domain}
                      </span>
                      <span className="text-[9px] font-medium text-muted-foreground">
                        {item.trade}
                      </span>
                    </div>

                    {/* Screenshot visual */}
                    <div className="relative h-[220px] sm:h-[240px] w-full overflow-hidden bg-surface-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        width={1280}
                        height={2800}
                        loading={idx < 3 ? "eager" : "lazy"}
                        className="block h-auto w-full object-cover object-top"
                      />
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-linear-to-t from-card/80 to-transparent" />
                      <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 rounded-full bg-ink/85 px-2.5 py-1 text-[10px] font-semibold text-ink-foreground backdrop-blur-xs">
                        <span>{item.name}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trade marquee — scrolling strip underneath */}
      <div className="relative border-t border-border/60 bg-card/40 py-3.5 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-5 sm:px-8">
          <span className="mono-label hidden shrink-0 text-[9px] text-muted-foreground/80 sm:block">
            Built for
          </span>
          <Marquee
            className="flex-1"
            duration={52}
            items={TRADES.map((trade) => (
              <span
                key={trade}
                className="whitespace-nowrap text-[12.5px] font-medium text-muted-foreground"
              >
                {trade}
              </span>
            ))}
          />
        </div>
      </div>
    </section>
  );
}
