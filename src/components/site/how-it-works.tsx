import { useState } from "react";
import { Sparkles, TrendingUp } from "lucide-react";

import { cn } from "@/lib/utils";
import { useBuildForm } from "./build-form";
import { PrimaryCta, SectionHeading } from "./ui-bits";
import {
  ASSETS,
  BoltIcon,
  CHART_DAYS,
  ChatGptIcon,
  ClaudeIcon,
  CursorIcon,
  LOCAL_MOBILE,
  STEP1_CARDS,
} from "./temlis-feature-section";

const CARD =
  "group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_36px_-24px_rgba(0,0,0,0.16)] transition-all hover:border-border/80 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.22)]";

const STEP_BADGE =
  "inline-flex items-center rounded-full bg-ink px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-foreground";

const MOCKUP_LABEL =
  "font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground";

/* Every step mockup shares one fixed height so the three headings line up */
const MOCKUP =
  "flex h-[196px] flex-col overflow-hidden rounded-2xl border border-border/70 bg-surface-2 p-3";

export function HowItWorks() {
  const { open } = useBuildForm();

  // Step 1 interactive style selection
  const [selectedStep1, setSelectedStep1] = useState("medspa");

  // Step 3 interactive chart hover
  const [hoveredDay, setHoveredDay] = useState<string | null>("Wed");
  const hoveredValue = CHART_DAYS.find((d) => d.day === hoveredDay)?.value;

  return (
    <section id="how-it-works" className="scroll-mt-24 border-y border-border bg-surface-2/60">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
            How it works
          </span>
          <SectionHeading className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-5xl">
            Three steps. <span className="serif-accent text-primary">No invoices</span> in between.
          </SectionHeading>
          <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-relaxed text-muted-foreground">
            Most builds go from brief to live preview in 48–72 hours.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* ==================== STEP 01 ==================== */}
          <div className={CARD}>
            <div>
              <div className="mb-4">
                <span className={STEP_BADGE}>STEP 01</span>
              </div>

              {/* Interactive style picker mockup */}
              <div className={MOCKUP}>
                <div className="mb-2.5 flex shrink-0 items-center justify-between text-[11px]">
                  <span className={MOCKUP_LABEL}>STYLE</span>
                  <span className="rounded-full bg-blue-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-blue-600">
                    1 SELECTED
                  </span>
                </div>

                <div className="grid min-h-0 flex-1 grid-cols-4 gap-1.5">
                  {STEP1_CARDS.map((card) => {
                    const isSelected = selectedStep1 === card.id;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedStep1(card.id)}
                        className={cn(
                          "relative h-full cursor-pointer overflow-hidden rounded-xl border transition-all",
                          isSelected
                            ? "border-primary shadow-sm ring-2 ring-primary/40"
                            : "border-border opacity-70 hover:border-border/80 hover:opacity-100",
                        )}
                      >
                        <img
                          src={card.img}
                          alt={`${card.title} — ${card.tag} website preview`}
                          className="h-full w-full bg-white object-cover object-top"
                          loading="lazy"
                        />
                        {/* Soft fade so the cropped page bottom never looks cut off */}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-surface-2 to-transparent" />
                        {isSelected && (
                          <div className="absolute inset-x-1 bottom-1 rounded bg-ink/80 py-0.5 text-center text-[7px] font-bold text-white backdrop-blur-xs">
                            ACTIVE
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  Claim your free build
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Six questions about your trade, your town and your goal. Two minutes, no calls.
                </p>
              </div>
            </div>
          </div>

          {/* ==================== STEP 02 ==================== */}
          <div className={CARD}>
            <div>
              <div className="mb-4">
                <span className={STEP_BADGE}>STEP 02</span>
              </div>

              {/* Build mockup */}
              <div className={MOCKUP}>
                <div className="mb-2 flex shrink-0 items-center justify-between text-[11px]">
                  <span className={MOCKUP_LABEL}>YOUR BUILD</span>
                  <span className="font-mono text-[9px] font-semibold text-emerald-600">DONE</span>
                </div>

                <div className="flex min-h-0 flex-1 items-center gap-2.5">
                  {/* Mini phone preview */}
                  <div className="relative h-full w-16 shrink-0 overflow-hidden rounded-xl border border-ink/40 bg-white shadow-xs">
                    <img
                      src={LOCAL_MOBILE.nails}
                      alt="Gel X Nails — local business website preview"
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent" />
                  </div>

                  {/* AI prompt chat panel */}
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
                    <div className="rounded-xl border border-border bg-card p-2 shadow-2xs">
                      <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-ink">
                        <Sparkles className="size-3 shrink-0 text-amber-500" />
                        <span className="truncate">Make the hero about 24/7 callouts.</span>
                      </div>
                    </div>

                    <div className="font-mono text-[9px] uppercase text-muted-foreground">
                      WORKS WITH ANY AI
                    </div>

                    <div className="flex items-center gap-1.5">
                      <ClaudeIcon className="size-3.5 text-amber-600 opacity-80" />
                      <ChatGptIcon className="size-3 text-emerald-700 opacity-80" />
                      <CursorIcon className="size-3 opacity-80" />
                      <img
                        src={ASSETS.aiLovable}
                        alt="Lovable"
                        className="size-3 rounded-full opacity-80"
                      />
                      <BoltIcon className="opacity-80" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  We build your custom site
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Designed to convert, then sent to you as a live preview with a walkthrough video.
                </p>
              </div>
            </div>
          </div>

          {/* ==================== STEP 03 ==================== */}
          <div className={CARD}>
            <div>
              <div className="mb-4">
                <span className={STEP_BADGE}>STEP 03</span>
              </div>

              {/* Interactive results chart mockup */}
              <div className={MOCKUP}>
                <div className="mb-2 flex shrink-0 items-center justify-between text-[11px]">
                  <span className={MOCKUP_LABEL}>YOURPAGE.COM</span>
                  <span className="flex items-center gap-1 font-mono text-[9px] font-semibold text-emerald-600">
                    <span className="size-1.5 animate-ping rounded-full bg-emerald-500" />
                    LIVE
                  </span>
                </div>

                <div className="flex shrink-0 items-baseline justify-between pt-1">
                  <div>
                    <span className="text-[10px] font-medium text-muted-foreground">Enquiries</span>
                    <div className="text-xl font-bold tracking-tight text-ink">41</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-[9.5px] font-semibold text-blue-600">
                    New page live <TrendingUp className="size-2.5" />
                  </span>
                </div>

                <div className="relative mt-2 min-h-0 w-full flex-1">
                  {hoveredDay && hoveredValue ? (
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 rounded bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-md">
                      {hoveredValue}
                    </div>
                  ) : null}

                  <svg viewBox="0 0 280 60" className="h-full w-full overflow-visible">
                    <defs>
                      <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 10,48 Q 50,45 80,38 T 150,14 T 210,24 T 270,8 L 270,60 L 10,60 Z"
                      fill="url(#salesGradient)"
                    />
                    <path
                      d="M 10,48 Q 50,45 80,38 T 150,14 T 210,24 T 270,8"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="150" cy="14" r="4.5" fill="#2563EB" className="animate-pulse" />
                    <circle cx="150" cy="14" r="2" fill="#FFFFFF" />
                  </svg>
                </div>

                <div className="mt-1 flex shrink-0 items-center justify-between font-mono text-[8.5px] text-muted-foreground">
                  {CHART_DAYS.map((d) => (
                    <button
                      key={d.day}
                      type="button"
                      onMouseEnter={() => setHoveredDay(d.day)}
                      className={cn(
                        "cursor-pointer rounded px-1 py-0.5 transition-colors",
                        hoveredDay === d.day ? "font-bold text-blue-600" : "hover:text-ink",
                      )}
                    >
                      {d.day}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  Go live, then build anything
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Keep it live for $50/mo and launch unlimited pages by describing what you need.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center text-center">
          <PrimaryCta size="lg" main="Claim My Free Website" onClick={open} />
          <p className="mt-3 text-[12.5px] text-muted-foreground">
            Free custom website · Unlimited pages for $50/mo · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
