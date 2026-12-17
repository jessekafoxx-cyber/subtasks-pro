import { useEffect, useState } from "react";
import {
  ArrowUp,
  Check,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { useBuildForm } from "./build-form";
import { SectionHeading } from "./ui-bits";

/* Cloud-hosted image assets from temlis.com */
const ASSETS = {
  skinisoPage:
    "https://vibe.filesafe.space/1797476885073986380/assets/db8c5b1f-e80e-48a0-bbfa-a071bc271f53.webp",
  skinisoBar:
    "https://vibe.filesafe.space/1797476885073986380/assets/54e04ddc-89ff-4327-9114-d7cf01efb767.webp",
  skinisoCard:
    "https://vibe.filesafe.space/1797476885073986380/assets/7fc76e23-ad77-4a06-b7a5-fd73d4f134cc.webp",
  strideDesktop:
    "https://vibe.filesafe.space/1797476885073986380/assets/e6f910ea-bd17-46e4-bb27-86b48b5d7a91.webp",
  strideMobile:
    "https://vibe.filesafe.space/1797476885073986380/assets/c017909f-0286-4b5f-95f1-f48acbe9b80c.webp",
  strideCard:
    "https://vibe.filesafe.space/1797476885073986380/assets/8b4c3ec7-cb09-4d4a-bc22-969230418363.webp",
  sundayHero:
    "https://vibe.filesafe.space/1797476885073986380/assets/3aa42b31-518d-4cdd-85a8-5cac343c8be2.webp",
  nutryCard:
    "https://vibe.filesafe.space/1797476885073986380/assets/256095c9-e142-4690-a7d5-22d7c3d00491.webp",
  smartwatchCard:
    "https://vibe.filesafe.space/1797476885073986380/assets/569f4873-f9df-4c12-954a-b3c362d66378.webp",
  aiLovable:
    "https://vibe.filesafe.space/1797476885073986380/assets/7a8d58b7-d520-4c85-86b9-7027ba737958.webp",
};

/* Clean inline SVG icons for AI tools so they never fail across browsers */
function ClaudeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-label="Claude AI">
      <path
        d="M4.5 14.2l4.5-2.5v-.2h-.2l-2.6-.1-3.4-.1L.5 11l-.5-.7.1-.3.5-.3.7.1 1.5.1 2.3.2 1.6.1 2.4.2h.4l.1-.2-.2-.1-.1-.1-2.4-1.6-2.6-1.7-1.4-1-.7-.5-.4-.5-.1-.9.6-.7.9.1.2.1.9.7 1.9 1.5 2.5 1.8.4.3.1-.1v-.1l-.1-.3-1.4-2.5L8 3.8l-.6-1.1-.2-.6-.1-.7.8-1 .4-.1 1 .1.4.4.6 1.4 1 2.3 1.6 3.1.4.9.2.9h.3v-.2l.1-1.7.2-2.1.3-2.7.1-.8.4-.9.7-.5.6.3.5.7-.1.4-.3 1.9-.6 3-.4 2h.2l.3-.2 1-1.3 1.7-2.1.7-.8.9-.9.5-.4h1l.8 1.1-.3 1.2-1.1 1.4-.9 1.2-1.3 1.7-.8 1.4.1.1.2-.1 2.9-.6 1.6-.3 1.8-.3.8.4.1.4-.3.8-2 .5-2.3.5-3.5.8h-.1v.1l1.6.1.7.1h1.6l3 .2.8.5.5.6-.1.5-1.2.6-1.7-.4-3.9-.9-1.3-.3h-.2v.1l1.1 1.1 2 1.8 2.5 2.4.1.6-.3.5-.3-.1-2.2-1.7-.9-.8-2-1.6h-.1v.2l.5.7 2.4 3.6.1 1.1-.2.4-.6.2-.7-.1-1.4-2-1.4-2.2-1.2-2h-.1l-.7 7.4-.3.4-.7.3-.6-.5-.3-.8.3-1.5.4-2 .3-1.6v-.2h-.1l-1.3 1.8-1.9 2.5-2.2 2.3-.5.1-.6-.4v-.8l1.3-1.9 1.6-2.3 1.4-2v-.2h-.1l-2.1 1.3-3.2 1.9-2.2 1.1-.8-.1-.4-.6.1-.7 1.8-1.2z"
        fill="#D97706"
      />
    </svg>
  );
}

function ChatGptIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-label="ChatGPT">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 8.487a4.485 4.485 0 0 1 2.365-1.98V12.08a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 8.487zm16.597 3.855l-5.833-3.387L15.124 7.79a.076.076 0 0 1 .071 0l4.83 2.79a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.797V7.465a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zM8.307 15.226l-2.02-1.164a.08.08 0 0 1-.038-.057V8.422a4.5 4.5 0 0 1 7.375-3.453l-.142.08-4.778 2.758a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5z" />
    </svg>
  );
}

function CursorIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 24" fill="none" aria-label="Cursor">
      <path
        d="M9.7 11.1l9.6 5.6c-.1.1-.1.2-.2.3L10.1 22.2c-.2.1-.5.1-.8 0L.3 17c-.1-.1-.2-.2-.2-.3l9.6-5.6z"
        fill="#72716D"
      />
      <path
        d="M9.7 0v11.1L.1 16.7C0 16.6 0 16.5 0 16.4V6c0-.2.1-.5.3-.6L9.3.1c.1-.1.3-.1.4-.1h0z"
        fill="#55544F"
      />
      <path
        d="M19.3 5.6c-.1-.1-.1-.2-.2-.3L10.1.1C10 0 9.8 0 9.7 0v11.1l9.6 5.6c.1-.1.1-.2.1-.3V6c0-.1 0-.3-.1-.4z"
        fill="#43413C"
      />
      <path
        d="M18.7 6c0 .1 0 .2-.1.3L9.9 21.4c-.1.1-.2.1-.2 0V11.4c0-.1 0-.2-.1-.2L18.7 6z"
        fill="#D6D5D2"
      />
      <path
        d="M18.6 6L9.6 11.2c0-.1-.1-.1-.2-.2L.9 6c-.1-.1-.1-.2 0-.2h17.5c.1 0 .2.1.2.2z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function BoltIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-mono font-extrabold tracking-tight text-ink",
        className,
      )}
    >
      <svg className="size-3 text-amber-500 fill-amber-500" viewBox="0 0 24 24">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
      <span className="text-[11px] lowercase tracking-normal">bolt</span>
    </span>
  );
}

const PROMPT_ROTATION = [
  "Match my ad and make it 30% off",
  "Change the hero headline to focus on results",
  "Add a sticky buy button that converts mobile traffic",
  "Swap product photos for our midnight black edition",
];

const STEP1_CARDS = [
  { id: "stride", title: "Sola Stride", tag: "E-Commerce", img: ASSETS.strideCard },
  { id: "nutry", title: "Nutry Daily", tag: "Health", img: ASSETS.nutryCard },
  { id: "smartwatch", title: "The Smartwatch", tag: "Tech & VSL", img: ASSETS.smartwatchCard },
  { id: "skiniso", title: "SkiniSo Cream", tag: "Beauty & Lead", img: ASSETS.skinisoCard },
];

const CHART_DAYS = [
  { day: "Sun", value: 240, height: 28 },
  { day: "Mon", value: 310, height: 42 },
  { day: "Tue", value: 420, height: 56 },
  { day: "Wed", value: 564, height: 86, isPeak: true },
  { day: "Thu", value: 480, height: 68 },
  { day: "Fri", value: 520, height: 74 },
  { day: "Sat", value: 610, height: 92 },
];

export function TemlisFeatureSection() {
  const { open } = useBuildForm();

  // Animated typing in Card 3
  const [promptIdx, setPromptIdx] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = PROMPT_ROTATION[promptIdx] ?? PROMPT_ROTATION[0]!;
    const typingSpeed = isDeleting ? 24 : 48;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (typedText.length < fullText.length) {
          setTypedText(fullText.slice(0, typedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2400);
        }
      } else {
        if (typedText.length > 0) {
          setTypedText(fullText.slice(0, typedText.length - 1));
        } else {
          setIsDeleting(false);
          setPromptIdx((prev) => (prev + 1) % PROMPT_ROTATION.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, promptIdx]);

  // Step 1 interactive selection
  const [selectedStep1, setSelectedStep1] = useState("skiniso");

  // Step 3 interactive chart hover
  const [hoveredDay, setHoveredDay] = useState<string | null>("Wed");

  return (
    <section
      id="built-to-convert"
      className="relative scroll-mt-36 px-5 pt-24 pb-16 sm:px-8 sm:pt-32 sm:pb-24"
    >
      {/* ============================================================== */}
      {/* PART 1: BENTO GRID (Conversion-Focused Landing Pages)           */}
      {/* ============================================================== */}
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <SectionHeading className="max-w-2xl mx-auto text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-ink">
            A site built to <span className="serif-accent text-primary">convert.</span>
            <br />
            Without the agency invoice.
          </SectionHeading>
          <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
            Every section is written and designed to turn local visitors into enquiries — clear
            offer, proof, objections handled, one obvious next step.
          </p>
        </div>

        {/* Bento Grid layout: 3 cards top, 2 cards bottom */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* ---------------- CARD 1: Sections Built to Convert ---------------- */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-16px_rgba(0,0,0,0.12)] transition-all hover:border-border/80 hover:shadow-[0_20px_38px_-18px_rgba(0,0,0,0.18)]">
            {/* Visual Header / Mockup preview */}
            <div className="relative flex h-52 w-full flex-col items-center justify-center rounded-2xl border border-border/70 bg-gradient-to-b from-surface-2 to-surface p-4">
              {/* Floating micro-badges */}
              <div className="absolute top-3 left-3">
                <span className="rounded-md bg-blue-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-blue-600 uppercase">
                  YOUR PAGE
                </span>
              </div>

              <div className="flex w-full max-w-[240px] flex-col gap-2.5">
                {/* Reviews Pill */}
                <div className="relative flex items-center justify-between rounded-xl border border-border/80 bg-card px-3 py-2 shadow-xs transition-transform duration-300 group-hover:-translate-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="size-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[12px] font-bold text-ink">4.9/5.0</span>
                  </div>
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase text-muted-foreground">
                    REVIEWS
                  </span>
                </div>

                {/* Guarantee Pill */}
                <div className="relative flex items-center justify-between rounded-xl border border-border/80 bg-card px-3 py-2 shadow-xs transition-transform duration-300 group-hover:-translate-y-0.5">
                  <div className="flex items-center gap-1.5 text-ink">
                    <ShieldCheck className="size-3.5 text-emerald-600" />
                    <span className="text-[12px] font-medium">Money-back guarantee</span>
                  </div>
                  <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase text-muted-foreground">
                    GUARANTEE
                  </span>
                </div>

                {/* CTA Button */}
                <div className="relative flex items-center justify-between rounded-xl border border-primary/20 bg-ink px-3.5 py-2.5 text-ink-foreground shadow-xs transition-all duration-300 group-hover:scale-[1.02]">
                  <span className="text-[12px] font-bold tracking-tight uppercase">
                    GET 50% OFF NOW →
                  </span>
                  <span className="rounded bg-card/20 px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase text-ink-foreground">
                    CTA
                  </span>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="mt-5">
              <h3 className="font-display text-[17px] font-bold tracking-tight text-ink">
                Sections Built to Convert
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                Reviews, guarantees and proof before the ask.
              </p>
            </div>
          </div>

          {/* ---------------- CARD 2: Sticky Call to Action ---------------- */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-16px_rgba(0,0,0,0.12)] transition-all hover:border-border/80 hover:shadow-[0_20px_38px_-18px_rgba(0,0,0,0.18)]">
            {/* Visual: Browser mockup with sticky CTA */}
            <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-border/70 bg-surface-2">
              {/* Browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-border/60 bg-card px-3 py-2">
                <span className="size-2 rounded-full bg-rose-400" />
                <span className="size-2 rounded-full bg-amber-400" />
                <span className="size-2 rounded-full bg-emerald-400" />
                <span className="mx-auto rounded bg-surface px-2.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  yourpage.com
                </span>
              </div>

              {/* Page Body Preview */}
              <div className="relative h-[calc(100%-30px)] w-full overflow-hidden bg-white">
                <img
                  src={ASSETS.skinisoPage}
                  alt="Page Preview"
                  className="h-full w-full object-cover object-top opacity-90 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Floating sticky bar mockup */}
                <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between rounded-full border border-ink/10 bg-card/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
                  <span className="truncate text-[10.5px] font-medium text-ink">
                    5 Reasons This Neck Cream is a Hit
                  </span>
                  <div className="relative flex shrink-0 items-center pl-1.5">
                    <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold text-primary-foreground shadow-xs">
                      Claim 50% Off
                    </span>
                    {/* Sticky CTA pointer chip */}
                    <span className="absolute -top-6 right-0 flex items-center gap-1 whitespace-nowrap rounded bg-blue-600 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-white shadow-md animate-bounce">
                      STICKY CTA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="mt-5">
              <h3 className="font-display text-[17px] font-bold tracking-tight text-ink">
                Sticky Call to Action
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                One clear next step that stays on screen as people scroll.
              </p>
            </div>
          </div>

          {/* ---------------- CARD 3: No Coding Needed ---------------- */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-16px_rgba(0,0,0,0.12)] transition-all hover:border-border/80 hover:shadow-[0_20px_38px_-18px_rgba(0,0,0,0.18)]">
            {/* Visual: AI prompt box mockup */}
            <div className="relative flex h-52 w-full flex-col justify-between rounded-2xl border border-border/70 bg-gradient-to-b from-surface-2 to-surface p-4">
              {/* Top notification pill */}
              <div className="flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
                <CheckCircle2 className="size-3.5 text-emerald-600" />
                <span className="text-[11px] font-semibold text-emerald-800">
                  Done. Your page is updated.
                </span>
              </div>

              {/* Chat / Prompt Input Bar */}
              <div className="rounded-2xl border border-border bg-card p-3 shadow-sm transition-all group-hover:border-primary/40 group-hover:ring-4 group-hover:ring-primary/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="size-4 shrink-0 text-amber-500" />
                  <span className="min-h-[20px] flex-1 font-sans text-[12.5px] text-ink">
                    {typedText}
                    <span className="inline-block w-1.5 animate-pulse font-bold text-primary">
                      |
                    </span>
                  </span>
                  <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs">
                    <ArrowUp className="size-3" strokeWidth={3} />
                  </div>
                </div>
              </div>

              {/* AI tools logos row */}
              <div className="flex items-center justify-center gap-3 pt-1">
                <ClaudeIcon className="size-4.5 text-amber-600 opacity-80 transition-opacity hover:opacity-100" />
                <ChatGptIcon className="size-4 text-emerald-700 opacity-80 transition-opacity hover:opacity-100" />
                <CursorIcon className="size-4 opacity-80 transition-opacity hover:opacity-100" />
                <img
                  src={ASSETS.aiLovable}
                  alt="Lovable"
                  className="size-4 rounded-full opacity-80 transition-opacity hover:opacity-100"
                />
                <BoltIcon className="opacity-80 transition-opacity hover:opacity-100" />
              </div>
            </div>

            {/* Card Content */}
            <div className="mt-5">
              <h3 className="font-display text-[17px] font-bold tracking-tight text-ink">
                No Coding Needed
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                Use it with any AI. Just tell it what to change.
              </p>
            </div>
          </div>

          {/* ---------------- CARD 4: Fast to Adapt (wide card) ---------------- */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-16px_rgba(0,0,0,0.12)] transition-all hover:border-border/80 hover:shadow-[0_20px_38px_-18px_rgba(0,0,0,0.18)] sm:col-span-2 lg:col-span-1">
            <div className="relative flex h-52 w-full items-center justify-center gap-4 rounded-2xl border border-border/70 bg-gradient-to-b from-surface-2 to-surface px-4 py-3">
              {/* Mobile Phone Mockup */}
              <div className="relative h-44 w-28 shrink-0 overflow-hidden rounded-[18px] border-2 border-ink/80 bg-ink p-1 shadow-md transition-transform duration-300 group-hover:-translate-y-1">
                <div className="h-full w-full overflow-hidden rounded-[14px] bg-white">
                  <img
                    src={ASSETS.sundayHero}
                    alt="Product Phone Preview"
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Checklist */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 rounded-lg bg-card/80 px-2.5 py-1.5 border border-border/60 shadow-2xs">
                  <Clock className="size-3.5 text-blue-600" />
                  <span className="text-[11.5px] font-semibold text-ink">Minutes, not days</span>
                </div>
                <div className="flex items-center gap-2 text-[12px] text-ink">
                  <span className="grid size-4.5 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span>New headline</span>
                </div>
                <div className="flex items-center gap-2 text-[12px] text-ink">
                  <span className="grid size-4.5 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span>New product photos</span>
                </div>
                <div className="flex items-center gap-2 text-[12px] text-ink">
                  <span className="grid size-4.5 place-items-center rounded-full bg-emerald-500/15 text-emerald-600">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span>New offer</span>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-[17px] font-bold tracking-tight text-ink">
                Fast to Adapt
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                Swap the copy, images and offer in minutes, not days.
              </p>
            </div>
          </div>

          {/* ---------------- CARD 5: Mobile & Desktop (wide card) ---------------- */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_28px_-16px_rgba(0,0,0,0.12)] transition-all hover:border-border/80 hover:shadow-[0_20px_38px_-18px_rgba(0,0,0,0.18)] sm:col-span-2 lg:col-span-2">
            <div className="relative flex h-52 w-full items-center justify-center overflow-hidden rounded-2xl border border-border/70 bg-surface-2 p-3">
              {/* Desktop Preview */}
              <div className="relative h-44 w-[65%] overflow-hidden rounded-xl border border-border/80 bg-white shadow-md transition-all duration-500 group-hover:scale-[1.01]">
                {/* Browser top */}
                <div className="flex items-center gap-1 border-b border-border/60 bg-surface-2 px-2.5 py-1">
                  <span className="size-1.5 rounded-full bg-rose-400" />
                  <span className="size-1.5 rounded-full bg-amber-400" />
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  <span className="mx-auto font-mono text-[9px] text-muted-foreground">
                    yourpage.com
                  </span>
                </div>
                <img
                  src={ASSETS.strideDesktop}
                  alt="Sola Stride Desktop"
                  className="h-[calc(100%-20px)] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              {/* Overlapping Floating Mobile Preview */}
              <div className="absolute right-8 top-4 h-44 w-24 overflow-hidden rounded-2xl border-2 border-ink/80 bg-ink p-0.5 shadow-xl transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-1">
                <img
                  src={ASSETS.strideMobile}
                  alt="Sola Stride Mobile"
                  className="h-full w-full rounded-[14px] object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-[17px] font-bold tracking-tight text-ink">
                Mobile & Desktop
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                Optimized for mobile, ready for desktop.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* PART 2: 3 SIMPLE STEPS (From Design to Launch in 3 Simple Steps) */}
      {/* ============================================================== */}
      <div className="mx-auto mt-20 max-w-6xl sm:mt-28">
        <div className="mb-12 text-center">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
            HOW IT WORKS
          </span>
          <SectionHeading className="mt-4 max-w-2xl mx-auto text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-ink">
            From Design to Launch
            <br />
            in 3 Simple Steps.
          </SectionHeading>
        </div>

        {/* 3 Step Cards Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* ==================== STEP 01 ==================== */}
          <div className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_36px_-24px_rgba(0,0,0,0.16)] transition-all hover:border-border/80 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.22)]">
            <div>
              {/* Step indicator badge */}
              <div className="mb-4">
                <span className="inline-flex items-center rounded-full bg-ink px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-foreground">
                  STEP 01
                </span>
              </div>

              {/* Interactive Mockup Container */}
              <div className="overflow-hidden rounded-2xl border border-border/70 bg-surface-2 p-3">
                <div className="mb-2.5 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                    LIBRARY
                  </span>
                  <span className="rounded-full bg-blue-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold text-blue-600">
                    1 SELECTED
                  </span>
                </div>

                {/* Grid of templates to click */}
                <div className="grid grid-cols-4 gap-1.5">
                  {STEP1_CARDS.map((card) => {
                    const isSelected = selectedStep1 === card.id;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setSelectedStep1(card.id)}
                        className={cn(
                          "relative aspect-[9/16] overflow-hidden rounded-xl border transition-all cursor-pointer",
                          isSelected
                            ? "border-primary ring-2 ring-primary/40 shadow-sm scale-102"
                            : "border-border opacity-70 hover:opacity-100 hover:border-border/80",
                        )}
                      >
                        <img
                          src={card.img}
                          alt={card.title}
                          className="h-full w-full object-cover object-top"
                          loading="lazy"
                        />
                        {isSelected && (
                          <div className="absolute bottom-1 left-1 right-1 rounded bg-ink/80 py-0.5 text-center text-[7px] font-bold text-white backdrop-blur-xs">
                            ACTIVE
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step Title & Description */}
              <div className="mt-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  Tell us about your business
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Six questions about your trade, your town and your goal. Two minutes, no calls.
                </p>
              </div>
            </div>
          </div>

          {/* ==================== STEP 02 ==================== */}
          <div className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_36px_-24px_rgba(0,0,0,0.16)] transition-all hover:border-border/80 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.22)]">
            <div>
              {/* Step indicator badge */}
              <div className="mb-4">
                <span className="inline-flex items-center rounded-full bg-ink px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-foreground">
                  STEP 02
                </span>
              </div>

              {/* Mockup Container */}
              <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-surface-2 p-3">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                    YOUR AI
                  </span>
                  <span className="font-mono text-[9px] font-semibold text-emerald-600">DONE</span>
                </div>

                <div className="flex items-center gap-2.5">
                  {/* Mini phone preview */}
                  <div className="relative h-28 w-16 shrink-0 overflow-hidden rounded-xl border border-ink/40 bg-white shadow-xs">
                    <img
                      src={ASSETS.sundayHero}
                      alt="Sunday Hero"
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>

                  {/* AI Prompt chat panel */}
                  <div className="flex flex-1 flex-col gap-2">
                    <div className="rounded-xl border border-border bg-card p-2 shadow-2xs">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium text-ink">
                        <Sparkles className="size-3 text-amber-500 shrink-0" />
                        <span className="truncate">Make it for Sunday Club, my hoodies.</span>
                      </div>
                    </div>

                    <div className="text-[9px] font-mono text-muted-foreground uppercase">
                      WORKS WITH ANY AI
                    </div>

                    <div className="flex items-center gap-1.5">
                      <ClaudeIcon className="size-3.5 text-amber-600 opacity-80" />
                      <ChatGptIcon className="size-3.5 text-emerald-700 opacity-80" />
                      <CursorIcon className="size-3.5 opacity-80" />
                      <BoltIcon className="scale-90 opacity-80" />
                    </div>

                    <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600">
                      <Check className="size-3" strokeWidth={3} />
                      <span>Your page is updated.</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step Title & Description */}
              <div className="mt-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  Make It Yours
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Add your offer, messaging, visuals, and calls to action.
                </p>
              </div>
            </div>
          </div>

          {/* ==================== STEP 03 ==================== */}
          <div className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[24px] border border-border bg-card p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_36px_-24px_rgba(0,0,0,0.16)] transition-all hover:border-border/80 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.22)]">
            <div>
              {/* Step indicator badge */}
              <div className="mb-4">
                <span className="inline-flex items-center rounded-full bg-ink px-2.5 py-1 font-mono text-[9.5px] font-bold uppercase tracking-wider text-ink-foreground">
                  STEP 03
                </span>
              </div>

              {/* Interactive Analytics Chart Mockup */}
              <div className="overflow-hidden rounded-2xl border border-border/70 bg-surface-2 p-3">
                <div className="mb-2 flex items-center justify-between text-[11px]">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-muted-foreground">
                    YOURPAGE.COM
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[9px] font-semibold text-emerald-600">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-ping" />
                    LIVE
                  </span>
                </div>

                {/* Sales metric */}
                <div className="flex items-baseline justify-between pt-1">
                  <div>
                    <span className="text-[10px] font-medium text-muted-foreground">Sales</span>
                    <div className="text-xl font-bold tracking-tight text-ink">$2,964</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/10 px-2 py-0.5 text-[9.5px] font-semibold text-blue-600">
                    New page live <TrendingUp className="size-2.5" />
                  </span>
                </div>

                {/* Animated / interactive SVG Chart */}
                <div className="relative mt-2 h-20 w-full">
                  {/* Floating tooltip on peak day */}
                  {hoveredDay && (
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 rounded bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-md">
                      $564
                    </div>
                  )}

                  <svg viewBox="0 0 280 60" className="h-full w-full overflow-visible">
                    <defs>
                      <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Area fill */}
                    <path
                      d="M 10,48 Q 50,45 80,38 T 150,14 T 210,24 T 270,8 L 270,60 L 10,60 Z"
                      fill="url(#salesGradient)"
                    />
                    {/* Line */}
                    <path
                      d="M 10,48 Q 50,45 80,38 T 150,14 T 210,24 T 270,8"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    {/* Peak node */}
                    <circle cx="150" cy="14" r="4.5" fill="#2563EB" className="animate-pulse" />
                    <circle cx="150" cy="14" r="2" fill="#FFFFFF" />
                  </svg>
                </div>

                {/* Days of week footer */}
                <div className="mt-1 flex items-center justify-between font-mono text-[8.5px] text-muted-foreground">
                  {CHART_DAYS.map((d) => (
                    <button
                      key={d.day}
                      type="button"
                      onMouseEnter={() => setHoveredDay(d.day)}
                      className={cn(
                        "cursor-pointer transition-colors px-1 py-0.5 rounded",
                        hoveredDay === d.day ? "font-bold text-blue-600" : "hover:text-ink",
                      )}
                    >
                      {d.day}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step Title & Description */}
              <div className="mt-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  Launch & Optimize
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">
                  Publish your page, measure performance, and keep improving.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Button from temlis.com */}
        <div className="mt-12 flex flex-col items-center justify-center text-center">
          <button
            type="button"
            onClick={open}
            className="group relative inline-flex cursor-pointer items-center justify-center rounded-full bg-ink px-8 py-4 text-sm font-bold uppercase tracking-wider text-ink-foreground transition-all duration-300 hover:bg-ink/90 hover:shadow-lg active:scale-98"
          >
            <span>GET FULL ACCESS →</span>
          </button>
          <p className="mt-3 text-[12.5px] text-muted-foreground">
            Free custom website · Unlimited pages for $50/mo · Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
