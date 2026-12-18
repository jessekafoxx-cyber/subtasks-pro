import { Check, Sparkles, Star, Users } from "lucide-react";

import { useBuildForm } from "./build-form";
import { RotatingWord } from "./rotating-word";
import { ArrowPills, DarkCta, PrimaryCta } from "./ui-bits";

const UNLIMITED_WORDS = ["Websites", "Agents", "Apps", "Pages", "Funnels", "AI Agents"];

interface HeroMockup {
  id: string;
  name: string;
  trade: string;
  image: string;
}

const HERO_MOCKUPS: HeroMockup[] = [
  {
    id: "plumbing",
    name: "Brightwell Plumbing",
    trade: "Plumbing & Drains",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8924ea573a049f43a/01-plumbing-brightwell.png",
  },
  {
    id: "medspa",
    name: "Maison Glow Med Spa",
    trade: "Medspa & Aesthetics",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c8261c75039a38914d/02-med-spa-maison-glow.png",
  },
  {
    id: "hvac",
    name: "Comfortcraft HVAC",
    trade: "HVAC & Heating",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3cb96391cdf194d5618/14-hvac-comfortcraft.png",
  },
  {
    id: "bakery",
    name: "Corner Crumb Bakery",
    trade: "Bakery & Cafe",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3c808b5b4cd19f5caf3/03-bakery-corner-crumb.png",
  },
  {
    id: "dental",
    name: "Lumi Dental",
    trade: "Dental Clinic",
    image: "https://files.leadconnectorhq.com/file/6b23d3cd08b5b4cd19f5cbb3/23-dental-lumi.png",
  },
  {
    id: "daycare",
    name: "Little Acorn Daycare",
    trade: "Preschool & Daycare",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ce08b5b4cd19f5cbc7/25-daycare-little-acorn.png",
  },
  {
    id: "detailing",
    name: "Gloss Theory Detailing",
    trade: "Auto Detailing & Ceramic",
    image:
      "https://files.leadconnectorhq.com/file/6b23d3ca08b5b4cd19f5cb13/07-car-detailing-gloss-theory.png",
  },
  {
    id: "roofing",
    name: "Summit Roofing",
    trade: "Roofing Contractor",
    image: "https://files.leadconnectorhq.com/file/6b23d3c86d7ec56cae462b04/06-roofing-summit.png",
  },
];

const STATS = [
  { value: "$0", label: "Upfront for your custom build" },
  { value: "48–72h", label: "From brief to live preview" },
  { value: "∞", label: "Pages, funnels and sites" },
  { value: "$50/mo", label: "Everything after that" },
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
          <stop stopColor="#2563EB" />
          <stop offset="0.55" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#22D3EE" />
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
      {/* soft drifting haze blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="drift-slow absolute -left-32 -top-40 size-[560px] rounded-full bg-lavender/80 blur-[120px]" />
        <div className="drift-slow absolute -right-24 -top-24 size-[460px] rounded-full bg-blush/80 blur-[120px] [animation-delay:-7s]" />
        <div className="absolute left-1/3 top-1/3 size-[420px] rounded-full bg-primary/10 blur-[130px]" />
      </div>

      {/* oversized faint word behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-6 hidden justify-center overflow-hidden opacity-70 lg:flex"
      >
        <span className="giant-word text-[clamp(4rem,10.5vw,9.5rem)]">local websites</span>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-16 lg:pb-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="text-left lg:col-span-7">
            <div className="rise-in inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3.5 py-1.5 shadow-[0_8px_24px_-20px_oklch(0.55_0.2_262/0.6)] backdrop-blur-sm">
              <Sparkles className="size-3.5 text-primary" strokeWidth={2.4} />
              <span className="text-[11.5px] font-medium tracking-tight text-ink/80 sm:text-[12px]">
                Built Specifically For Local Businesses ·{" "}
                <span className="font-semibold text-primary">$50/mo</span> unlimited pages
              </span>
            </div>

            <h1 className="display-tight mt-6 text-[clamp(2.1rem,4.1vw,3.75rem)] text-ink">
              <span className="block">
                We'll build your website{" "}
                <span className="serif-accent whitespace-nowrap text-primary">for free.</span>
              </span>
              <span className="mt-2.5 block whitespace-nowrap text-[clamp(1.4rem,3.35vw,3rem)] leading-[1.06]">
                <span className="text-signal">$50/mo</span>{" "}
                <span className="text-ink/55">for unlimited</span>{" "}
                <RotatingWord words={UNLIMITED_WORDS} stable wordClassName="text-gradient-blue" />
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted-foreground text-pretty sm:text-[16.5px]">
              Get your custom, conversion-ready website designed, built, and live in 48–72 hours at
              $0 initial cost. Keep it running, secure, and launch unlimited additional pages or
              updates whenever you need for just $50/mo.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <PrimaryCta
                size="lg"
                main="Build My Website For Free"
                onClick={open}
                className="w-full justify-between sm:w-auto sm:justify-start"
              />
              <DarkCta size="lg" href="#pricing" variant="glass" className="w-full sm:w-auto">
                See $50/mo Unlimited Plan
              </DarkCta>
            </div>

            <ArrowPills
              className="mt-5"
              items={[
                {
                  t: "$0 upfront",
                  icon: <Check className="size-3 text-signal" strokeWidth={3.5} />,
                },
                {
                  t: "Ready in 48–72 hours",
                  icon: <Check className="size-3 text-signal" strokeWidth={3.5} />,
                },
                {
                  t: "No contracts",
                  icon: <Check className="size-3 text-signal" strokeWidth={3.5} />,
                },
              ]}
            />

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

            {/* Compatible with */}
            <div className="mt-8">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                <span>Compatible With</span>
                <span className="h-px w-8 bg-border" />
                <span className="text-[10px] font-medium tracking-normal text-muted-foreground/80 normal-case">
                  Connect your favorite AI tools
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:gap-3">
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

          {/* Right column: vertical scroll of real site designs */}
          <div className="relative lg:col-span-5">
            {/* ambient glow behind the column */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-6 top-10 -z-10 h-[420px] rounded-[50%] bg-primary/18 blur-[90px]"
            />

            {/* floating tilted proof pills */}
            <div className="pointer-events-none absolute -left-2 top-2 z-10 hidden rotate-[-6deg] lg:block">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/95 px-3 py-1.5 shadow-[0_10px_24px_-16px_oklch(0.2_0.022_265/0.5)] backdrop-blur-sm">
                <span className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-2.5 fill-primary text-primary" />
                  ))}
                </span>
                <span className="text-[10.5px] font-semibold text-ink">5.0 from local owners</span>
              </span>
            </div>

            <div className="pointer-events-none absolute -right-2 bottom-8 z-10 hidden rotate-[5deg] lg:block">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/95 px-3 py-1.5 shadow-[0_10px_24px_-16px_oklch(0.2_0.022_265/0.5)] backdrop-blur-sm">
                <span className="pulse-dot size-1.5 rounded-full bg-signal" />
                <span className="text-[10.5px] font-semibold text-ink">15 free builds left</span>
              </span>
            </div>

            <div className="hero-fade-y relative mx-auto h-[540px] w-full max-w-[440px] overflow-hidden sm:h-[620px]">
              <div className="marquee-vertical flex flex-col gap-5">
                {[...HERO_MOCKUPS, ...HERO_MOCKUPS].map((item, idx) => (
                  <figure
                    key={`${item.id}-${idx}`}
                    className="soft-card-lg group relative h-[236px] overflow-hidden rounded-[20px] bg-card transition-transform duration-500 hover:-translate-y-1 sm:h-[300px]"
                  >
                    <img
                      src={item.image}
                      alt={`${item.name} website design`}
                      loading={idx < 3 ? "eager" : "lazy"}
                      className="block h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-card/95 via-card/40 to-transparent" />
                    <figcaption className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-card/85 px-2.5 py-1 text-[10.5px] font-semibold text-ink backdrop-blur-sm">
                      <span className="size-1.5 rounded-full bg-signal" />
                      {item.name}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* stat band */}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[22px] border border-border bg-border/70 soft-card sm:mt-12 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.value} className="bg-card/90 px-5 py-5 text-center backdrop-blur-sm">
              <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold leading-none tracking-tight text-ink">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
