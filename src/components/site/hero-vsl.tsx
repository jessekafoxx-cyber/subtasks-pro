import { useRef, useState } from "react";
import { Lock, Play, Sparkles } from "lucide-react";

const VSL_SRC =
  "https://files.leadconnectorhq.com/file/6b23d3b6bb6d5c71791c5e79/ai-studio-sales-video.mp4";

const VSL_POSTER =
  "https://vibe.filesafe.space/1797476885073986380/assets/3f88ca67-ba45-460d-b8d6-daf700081d0a.png";

export function HeroVsl() {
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
    <div className="relative isolate mx-auto mt-12 w-full max-w-4xl sm:mt-16">
      {/* soft purple glow behind the frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-12 -z-10 flex justify-center"
      >
        <div className="h-60 w-[78%] rounded-full bg-primary/25 blur-[85px]" />
      </div>

      <div className="relative">
        {/* stacked frame, for depth */}
        <div
          aria-hidden
          className="absolute inset-x-5 -bottom-2.5 top-9 -z-10 rounded-[26px] border border-border/80 bg-card/70"
        />

        <figure className="relative overflow-hidden rounded-[24px] border border-border bg-card p-1.5 soft-card-lg">
          <div className="overflow-hidden rounded-[19px] bg-surface-2">
            {/* browser chrome */}
            <div className="flex items-center gap-2 border-b border-border/70 px-3 py-2.5 sm:px-4">
              <span className="flex shrink-0 gap-1.5">
                <span className="size-2 rounded-full bg-border" />
                <span className="size-2 rounded-full bg-border" />
                <span className="size-2 rounded-full bg-border" />
              </span>
              <span className="ml-1 flex min-w-0 flex-1 items-center gap-1.5 rounded-full border border-border/70 bg-card px-2.5 py-1">
                <Lock className="size-2.5 shrink-0 text-signal" strokeWidth={3} />
                <span className="truncate font-mono text-[10px] tracking-tight text-muted-foreground">
                  freelocal.site/your-business
                </span>
              </span>
              <span className="mono-label hidden shrink-0 text-[9px] text-muted-foreground sm:block">
                VSL · 1:30
              </span>
            </div>

            <div className="relative aspect-video bg-ink">
              <video
                ref={videoRef}
                src={VSL_SRC}
                poster={VSL_POSTER}
                playsInline
                preload="metadata"
                controls={started}
                onPlaying={() => setPlaying(true)}
                className="size-full object-cover"
              />

              {!playing ? (
                <button
                  type="button"
                  onClick={start}
                  aria-label="Play the free build walkthrough"
                  className="group absolute inset-0 grid cursor-pointer place-items-center"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-ink/70 via-ink/15 to-ink/5"
                  />
                  <span className="relative flex flex-col items-center gap-4 px-6">
                    <span className="grid size-16 place-items-center rounded-full bg-card text-primary shadow-[0_18px_40px_-12px_oklch(0.19_0.005_285/0.55)] transition-transform duration-300 group-hover:scale-105 sm:size-20">
                      {started ? (
                        <span className="size-6 animate-spin rounded-full border-2 border-primary/25 border-t-primary sm:size-7" />
                      ) : (
                        <Play className="ml-0.5 size-6 fill-current sm:size-7" />
                      )}
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-full border border-card/25 bg-ink/40 px-3.5 py-1.5 backdrop-blur-md">
                      <Sparkles className="size-3 text-card" strokeWidth={2.4} />
                      <span className="text-[11.5px] font-medium text-card">
                        {started ? "Loading the walkthrough…" : "Watch the 90-second walkthrough"}
                      </span>
                    </span>
                  </span>
                </button>
              ) : null}
            </div>
          </div>
        </figure>
      </div>

      <figcaption className="mt-5 flex flex-col items-center justify-between gap-2 px-1 sm:flex-row">
        <span className="mono-label text-[9.5px] text-muted-foreground">
          A real build · brief to live site
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-signal" />
          <span className="text-[11px] font-medium text-muted-foreground">
            No card, no invoice — you only pay if you love it
          </span>
        </span>
      </figcaption>
    </div>
  );
}
