import { useEffect, useState, type ReactNode } from "react";
import { Check, Search, Sparkles, Star } from "lucide-react";

import { prefersReducedMotion, useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

import { useBuildForm } from "./build-form";
import { GiantWord, PrimaryCta, SectionIntro } from "./ui-bits";

const SEARCH_QUERY = "plumber near me · Fayetteville, NC";
const AI_PROMPT = "Add a page for my $99 spring tune-up special in Fayetteville";

const SEO_ITEMS = [
  "Google Business schema for Fayetteville, NC",
  "Service pages for every service you offer",
  "Town pages: Fayetteville · Hope Mills · Spring Lake",
  "Titles and meta descriptions",
  "Mobile-first, loads in under 2 seconds",
];

const PROMPT_CARDS = [
  "Write a page for customers in Hope Mills",
  "Add a booking page for my services",
  'Help my site show up for "[service] near me" in Fayetteville',
];

const PROMPT_ROTATION = [-3, 1.5, -1.5];

/* ---------------- helpers ---------------- */

function useTypewriter(text: string, active: boolean, speed = 45, startDelay = 350) {
  const [out, setOut] = useState("");

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setOut(text);
      return;
    }

    let index = 0;
    let interval = 0;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        index += 1;
        setOut(text.slice(0, index));
        if (index >= text.length) window.clearInterval(interval);
      }, speed);
    }, startDelay);

    return () => {
      window.clearTimeout(start);
      window.clearInterval(interval);
    };
  }, [text, active, speed, startDelay]);

  return out;
}

function Caret() {
  return <span className="ml-0.5 inline-block h-2.5 w-px animate-pulse bg-primary align-middle" />;
}

function BentoCard({
  index,
  text,
  className,
  children,
}: {
  index: number;
  text: ReactNode;
  className?: string;
  children: (inView: boolean) => ReactNode;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);

  return (
    <div
      ref={ref}
      className={cn("transition-all duration-700 ease-out", className)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(16px)",
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div className="group flex h-full flex-col rounded-[22px] border border-border taffy-card taffy-card-hover p-4 sm:p-5">
        <p className="mx-auto max-w-[36ch] text-center text-[12.5px] font-semibold leading-snug text-ink sm:text-[13px]">
          {text}
        </p>
        <div className="mt-3.5 flex flex-1 flex-col justify-center rounded-2xl border border-border/70 taffy-panel p-3 sm:p-4">
          {children(inView)}
        </div>
      </div>
    </div>
  );
}

/* ---------------- card 1: map pack ---------------- */

function MapPin({
  active,
  className,
  style,
}: {
  active?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span className={cn("absolute", className)} style={style}>
      <span
        className={cn(
          "relative block rotate-[-45deg] rounded-[50%_50%_50%_0] border shadow-sm",
          active ? "size-4 border-primary bg-primary" : "size-3 border-ink/20 bg-card",
        )}
      >
        <span
          className={cn(
            "absolute inset-0 m-auto size-1 rounded-full",
            active ? "bg-card" : "bg-border",
          )}
        />
      </span>
    </span>
  );
}

function MapPackCard({ inView }: { inView: boolean }) {
  const typed = useTypewriter(SEARCH_QUERY, inView, 42, 300);

  return (
    <div className="flex w-full flex-col gap-2.5">
      {/* search bar */}
      <div className="flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-2xs">
        <Search className="size-3.5 shrink-0 text-muted-foreground" strokeWidth={2.4} />
        <span className="min-w-0 flex-1 truncate text-[10.5px] text-ink">
          {typed}
          <Caret />
        </span>
      </div>

      {/* simple map */}
      <div className="relative h-[68px] overflow-hidden rounded-xl border border-border bg-surface">
        <span className="absolute -left-4 top-6 h-1.5 w-[130%] -rotate-6 rounded-full bg-card" />
        <span className="absolute -left-4 top-16 h-1.5 w-[130%] rotate-3 rounded-full bg-card" />
        <span className="absolute -top-4 left-14 h-[130%] w-1.5 rotate-12 rounded-full bg-card" />
        <span className="absolute -top-4 right-10 h-[130%] w-1.5 -rotate-6 rounded-full bg-card" />

        <span className="absolute left-2 top-2 rounded-full bg-card/90 px-1.5 py-px text-[7.5px] font-semibold text-muted-foreground">
          Fayetteville, NC
        </span>

        <MapPin
          className="left-[18%] top-[52%] transition-all duration-500 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(-8px)",
            transitionDelay: "750ms",
          }}
        />
        <MapPin
          active
          className="left-[46%] top-[30%] transition-all duration-500 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(-8px)",
            transitionDelay: "900ms",
          }}
        />
        <MapPin
          className="right-[14%] top-[58%] transition-all duration-500 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(-8px)",
            transitionDelay: "1050ms",
          }}
        />
      </div>

      {/* map pack listings */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-start gap-2 rounded-lg border border-border/70 bg-card px-2 py-1">
          <span className="mt-0.5 size-5 shrink-0 rounded-md bg-muted" />
          <div className="flex-1 space-y-1 pt-0.5">
            <span className="block h-1.5 w-16 rounded-full bg-border" />
            <span className="block h-1 w-10 rounded-full bg-border/70" />
          </div>
        </div>

        <div
          className="relative flex items-start gap-2 rounded-lg border border-primary/30 bg-primary/5 px-2 py-1 transition-all duration-500 ease-out"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(10px)",
            transitionDelay: "1150ms",
          }}
        >
          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md bg-primary/15">
            <span className="size-2 rounded-[3px] bg-primary" />
          </span>
          <div className="min-w-0 flex-1">
            <span className="block truncate text-[9.5px] font-bold leading-tight text-ink">
              Your Business · Fayetteville, NC
            </span>
            <span className="mt-0.5 flex items-center gap-1">
              <span className="flex items-center">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-2 fill-primary text-primary" />
                ))}
              </span>
              <span className="text-[7.5px] font-medium text-muted-foreground">
                4.9 · Open now · Call · Directions
              </span>
            </span>
          </div>
          <span
            className={cn(
              "absolute -top-2 right-1.5 rounded-full bg-primary px-1.5 py-px text-[7px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm",
              inView && "pop-once",
            )}
            style={{ animationDelay: "1550ms" }}
          >
            In the top 3
          </span>
        </div>

        <div className="flex items-start gap-2 rounded-lg border border-border/70 bg-card px-2 py-1">
          <span className="mt-0.5 size-5 shrink-0 rounded-md bg-muted" />
          <div className="flex-1 space-y-1 pt-0.5">
            <span className="block h-1.5 w-14 rounded-full bg-border" />
            <span className="block h-1 w-9 rounded-full bg-border/70" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- card 2: prompt to page ---------------- */

function PromptToPageCard({ inView }: { inView: boolean }) {
  const typed = useTypewriter(AI_PROMPT, inView, 34, 400);

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center gap-2 sm:gap-3">
        {/* prompt box */}
        <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-3 shadow-2xs">
          <div className="flex items-start gap-1.5">
            <Sparkles className="mt-px size-3 shrink-0 text-primary" strokeWidth={2.4} />
            <span className="min-w-0 flex-1 text-[10px] leading-snug text-ink">
              {typed}
              <Caret />
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/70 pt-2">
            <span className="text-[8px] font-medium text-muted-foreground">Describe a change</span>
            <span className="rounded-full bg-primary px-2 py-0.5 text-[8px] font-bold text-primary-foreground">
              Build
            </span>
          </div>
        </div>

        {/* connector */}
        <span
          className={cn(
            "hidden h-px w-4 origin-left bg-border transition-transform duration-500 ease-out sm:block",
            inView ? "scale-x-100" : "scale-x-0",
          )}
          style={{ transitionDelay: "900ms" }}
        />

        {/* AI Studio tag */}
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-card px-2 py-1 text-[8px] font-semibold text-ink shadow-2xs transition-all duration-500 ease-out",
            inView ? "opacity-100" : "opacity-0",
          )}
          style={{ transitionDelay: "1000ms" }}
        >
          <Sparkles className="size-2 text-primary" strokeWidth={3} />
          AI Studio
        </span>

        {/* connector */}
        <span
          className={cn(
            "hidden h-px w-4 origin-left bg-border transition-transform duration-500 ease-out sm:block",
            inView ? "scale-x-100" : "scale-x-0",
          )}
          style={{ transitionDelay: "1150ms" }}
        />

        {/* phone mockup */}
        <div
          className={cn(
            "w-[92px] shrink-0 transition-all duration-700 ease-out sm:w-[104px]",
            inView ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
          style={{ transitionDelay: "1250ms" }}
        >
          <div className="rounded-[16px] border-2 border-ink/80 bg-ink p-0.5 shadow-sm">
            <div className="overflow-hidden rounded-[12px] bg-card">
              <div className="flex items-center justify-between gap-1 border-b border-border/70 px-1.5 py-1">
                <span className="truncate text-[6.5px] font-bold leading-none text-ink">
                  Spring Special
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full bg-signal-soft px-1 py-px text-[6px] font-bold uppercase tracking-wider text-signal",
                    inView && "pop-once",
                  )}
                  style={{ animationDelay: "1650ms" }}
                >
                  Live
                </span>
              </div>
              <div className="p-1.5">
                <span className="block h-20 w-full rounded-md bg-muted" />
                <span className="mt-1.5 block h-1.5 w-full rounded-full bg-muted" />
                <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-muted" />
                <div className="mt-1.5 space-y-1">
                  <span className="block h-1 w-full rounded-full bg-border/60" />
                  <span className="block h-1 w-4/5 rounded-full bg-border/60" />
                  <span className="block h-1 w-3/5 rounded-full bg-border/60" />
                  <span className="block h-1 w-2/5 rounded-full bg-border/60" />
                </div>
                <span className="mt-2 block rounded-full bg-primary py-1 text-center text-[7px] font-bold text-primary-foreground">
                  Book now
                </span>
                <span className="mt-1.5 block h-1 w-1/2 rounded-full bg-border/70" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <span
        className={cn(
          "inline-flex items-center gap-1 rounded-full border border-signal/25 bg-signal-soft px-2 py-0.5 text-[8px] font-semibold text-signal transition-all duration-500 ease-out",
          inView ? "opacity-100" : "opacity-0",
        )}
        style={{ transitionDelay: "1750ms" }}
      >
        <Check className="size-2" strokeWidth={4} />
        New page added in 12 seconds
      </span>
    </div>
  );
}

/* ---------------- card 3: local SEO ---------------- */

function SpeedGauge({ inView }: { inView: boolean }) {
  const [score, setScore] = useState(0);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setScore(98);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / 1400);
      const eased = 1 - Math.pow(1 - progress, 3);
      setScore(Math.round(98 * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  return (
    <div className="relative shrink-0">
      <svg viewBox="0 0 64 64" className="size-[68px] -rotate-90">
        <circle cx="32" cy="32" r={radius} className="fill-none stroke-border" strokeWidth="6" />
        <circle
          cx="32"
          cy="32"
          r={radius}
          className="fill-none stroke-primary"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - (circumference * score) / 100}
          style={{ transition: "stroke-dashoffset 0.18s linear" }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <span className="block font-display text-[15px] font-extrabold leading-none text-ink">
            {score}
          </span>
          <span className="mt-0.5 block font-mono text-[7px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            Speed
          </span>
        </div>
      </div>
    </div>
  );
}

function LocalSeoCard({ inView }: { inView: boolean }) {
  return (
    <div className="flex w-full items-center gap-3 sm:gap-4">
      <SpeedGauge inView={inView} />

      <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-2.5 shadow-2xs">
        <ul className="space-y-1.5">
          {SEO_ITEMS.map((item, i) => (
            <li key={item} className="flex items-start gap-1.5">
              <span
                className={cn(
                  "mt-px grid size-3 shrink-0 place-items-center rounded-full transition-all duration-300 ease-out",
                  inView
                    ? "scale-100 bg-signal-soft text-signal"
                    : "scale-75 bg-muted text-transparent",
                )}
                style={{ transitionDelay: `${900 + i * 160}ms` }}
              >
                <Check className="size-2" strokeWidth={4} />
              </span>
              <span
                className={cn(
                  "text-[9px] leading-snug text-ink transition-opacity duration-500",
                  inView ? "opacity-100" : "opacity-40",
                )}
                style={{ transitionDelay: `${900 + i * 160}ms` }}
              >
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------- card 4: prompt library ---------------- */

function PromptLibraryCard({ inView }: { inView: boolean }) {
  return (
    <div className="relative h-[126px] w-full">
      {PROMPT_CARDS.map((prompt, i) => (
        <div
          key={prompt}
          className="absolute inset-x-0 transition-all duration-700 ease-out"
          style={{
            top: i * 38,
            zIndex: 30 - i * 10,
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transitionDelay: `${i * 140}ms`,
          }}
        >
          <div
            className={cn(inView && "float-soft")}
            style={{ animationDelay: `${700 + i * 180}ms` }}
          >
            <div
              className={cn(
                "rounded-xl border px-2.5 py-2 shadow-2xs",
                i === PROMPT_CARDS.length - 1
                  ? "border-primary/30 bg-primary/5"
                  : "border-border bg-card",
              )}
              style={{ transform: `rotate(${PROMPT_ROTATION[i]}deg)` }}
            >
              <div className="flex items-start gap-1.5">
                <Sparkles
                  className={cn(
                    "mt-px size-2.5 shrink-0",
                    i === PROMPT_CARDS.length - 1 ? "text-primary" : "text-muted-foreground",
                  )}
                  strokeWidth={2.4}
                />
                <span className="text-[9px] leading-snug text-ink">{prompt}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- section ---------------- */

export function FayettevilleProof() {
  const { open } = useBuildForm();

  return (
    <section
      id="fayetteville"
      className="band-wash relative scroll-mt-24 overflow-hidden border-t border-border px-5 py-16 sm:px-8 sm:py-24"
    >
      <GiantWord className="-top-2">local proof</GiantWord>

      <div className="relative mx-auto max-w-6xl">
        <SectionIntro eyebrow="Local proof · Fayetteville, NC" className="max-w-3xl">
          Here's why our <span className="serif-accent text-primary">Fayetteville</span> websites
          outperform the rest
        </SectionIntro>

        <div className="mt-10 grid gap-4 sm:gap-5 lg:grid-cols-5">
          <BentoCard
            index={0}
            className="lg:col-span-2"
            text="Built to show up in the Google map pack when people in Fayetteville search for what you do"
          >
            {(inView) => <MapPackCard inView={inView} />}
          </BentoCard>

          <BentoCard
            index={1}
            className="lg:col-span-3"
            text="Customize your free site yourself. Just type what you want and the AI builds it"
          >
            {(inView) => <PromptToPageCard inView={inView} />}
          </BentoCard>

          <BentoCard
            index={2}
            className="lg:col-span-3"
            text="Local SEO set up from day one: fast pages, Google schema and a page for every service and town you cover"
          >
            {(inView) => <LocalSeoCard inView={inView} />}
          </BentoCard>

          <BentoCard
            index={3}
            className="lg:col-span-2"
            text="Ready-made prompts for local businesses, so you never start from a blank page"
          >
            {(inView) => <PromptLibraryCard inView={inView} />}
          </BentoCard>
        </div>

        <div className="mt-10 flex justify-center">
          <PrimaryCta
            size="lg"
            main="Claim My Free Website"
            sub="$0 build · Live in 48–72 hours"
            onClick={open}
          />
        </div>
      </div>
    </section>
  );
}
