import { useRef, useState } from "react";
import { CheckCircle2, Play, Sparkles, Zap } from "lucide-react";

import { useBuildForm } from "./build-form";
import { PrimaryCta, SectionHeading } from "./ui-bits";

const VSL_SRC =
  "https://files.leadconnectorhq.com/file/6b23d3b6bb6d5c71791c5e79/ai-studio-sales-video.mp4#t=0.1";

const HIGHLIGHTS = [
  {
    title: "One sentence to build",
    desc: "Describe what you need in plain English — a new offer, review section, or seasonal promo.",
  },
  {
    title: "Unlimited pages & edits",
    desc: "Never pay a designer $1,500 again just to tweak a headline, swap images, or launch a funnel.",
  },
  {
    title: "Full hosting & domain included",
    desc: "Lightning-fast speed, SSL security, and mobile conversion structure built into every page.",
  },
];

export function AiStudioVslSection() {
  const { open } = useBuildForm();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    const el = videoRef.current;
    if (!el) return;
    setStarted(true);
    void el.play().catch(() => {
      setStarted(false);
      setPlaying(false);
    });
  };

  return (
    <section
      id="walkthrough"
      className="mx-auto max-w-5xl scroll-mt-24 px-5 pb-16 sm:px-8 sm:pb-24"
    >
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3.5 py-1.5 shadow-[0_8px_24px_-20px_oklch(0.5_0.222_293.5/0.6)] backdrop-blur-sm">
          <Sparkles className="size-3.5 text-primary" strokeWidth={2.4} />
          <span className="text-[11.5px] font-semibold tracking-tight text-ink/80 sm:text-[12px]">
            AI Studio Walkthrough · 90 Seconds
          </span>
        </div>

        <SectionHeading className="mt-4 text-[clamp(1.9rem,4vw,3rem)]">
          Want to see what you get when you keep access to{" "}
          <span className="serif-accent text-primary">AI Studio?</span>
        </SectionHeading>

        <p className="mx-auto mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground sm:text-[16px]">
          Watch how effortless it is to launch new landing pages, change text, swap images, and
          build entire new sites for your local business whenever you need.
        </p>
      </div>

      {/* Clean video container with ambient glow */}
      <div className="relative isolate mx-auto mt-10 w-full max-w-4xl sm:mt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-12 -top-8 -z-10 h-64 rounded-full bg-primary/20 blur-[100px]"
        />

        <div className="group relative overflow-hidden rounded-[26px] bg-ink soft-card-lg">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-linear-to-br from-primary/30 via-ink to-ink"
          />
          <video
            ref={videoRef}
            src={VSL_SRC}
            playsInline
            preload="metadata"
            controls={started}
            onPlaying={() => setPlaying(true)}
            className="relative aspect-video w-full object-cover"
          />

          {!playing ? (
            <button
              type="button"
              onClick={start}
              aria-label="Play the AI Studio walkthrough video"
              className="absolute inset-0 grid cursor-pointer place-items-center"
            >
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-ink/65 via-ink/15 to-transparent"
              />
              <div className="relative flex flex-col items-center gap-3">
                <span className="relative grid size-16 place-items-center rounded-full bg-card/95 text-primary shadow-[0_16px_40px_-14px_oklch(0.19_0.005_285/0.6)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 sm:size-[76px]">
                  {started ? (
                    <span className="size-6 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
                  ) : (
                    <Play className="ml-1 size-7 fill-current" />
                  )}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-card/20 bg-ink/50 px-3.5 py-1.5 text-[11.5px] font-medium text-card backdrop-blur-md">
                  <Zap className="size-3 text-signal" fill="currentColor" />
                  <span>Click to watch walkthrough (1:30)</span>
                </span>
              </div>
            </button>
          ) : null}
        </div>

        <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] font-medium text-muted-foreground">
          <span className="mono-label text-[9.5px] text-ink/50">Full demo</span>
          <span className="text-border">·</span>
          <span>See live AI page generation in real time</span>
          <span className="text-border">·</span>
          <span>Included on the $50/mo plan</span>
        </p>
      </div>

      {/* Feature highlights grid below video */}
      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
        {HIGHLIGHTS.map((item) => (
          <div
            key={item.title}
            className="rounded-[20px] border border-border bg-card p-5 soft-card"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0 text-signal" />
              <h4 className="font-display text-[14px] font-semibold text-ink">{item.title}</h4>
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Bottom CTA in this section */}
      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <PrimaryCta
          size="lg"
          main="Claim My Free Website"
          onClick={open}
          className="w-full max-w-sm sm:w-auto"
        />
        <p className="text-[12px] text-muted-foreground">
          Your initial custom site is 100% free · Keep access to AI Studio for $50/mo
        </p>
      </div>
    </section>
  );
}
