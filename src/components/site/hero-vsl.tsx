import { useRef, useState } from "react";
import { Play } from "lucide-react";

const VSL_SRC =
  "https://files.leadconnectorhq.com/file/6b23d3b6bb6d5c71791c5e79/ai-studio-sales-video.mp4#t=0.1";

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
    <div className="relative isolate mx-auto mt-14 w-full max-w-4xl sm:mt-20">
      {/* soft glow that melts into the hero gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 -top-10 -z-10 h-56 rounded-full bg-primary/20 blur-[95px]"
      />

      <div className="group relative overflow-hidden rounded-[26px] bg-ink soft-card-lg">
        {/* branded backdrop, only visible for the instant before the first frame paints */}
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
            aria-label="Play the free build walkthrough"
            className="absolute inset-0 grid cursor-pointer place-items-center"
          >
            <span
              aria-hidden
              className="absolute inset-0 bg-linear-to-t from-ink/60 via-ink/10 to-transparent"
            />
            <span className="relative grid size-16 place-items-center rounded-full bg-card/95 text-primary shadow-[0_16px_40px_-14px_oklch(0.19_0.005_285/0.6)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 sm:size-[72px]">
              {started ? (
                <span className="size-6 animate-spin rounded-full border-2 border-primary/25 border-t-primary" />
              ) : (
                <Play className="ml-0.5 size-6 fill-current" />
              )}
            </span>
          </button>
        ) : null}
      </div>

      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11.5px] font-medium text-ink/60">
        <span className="mono-label text-[9px] text-ink/45">90 seconds</span>
        <span className="text-ink/25">·</span>
        <span>See a real build go from brief to live site</span>
        <span className="text-ink/25">·</span>
        <span>No card, no invoice</span>
      </p>
    </div>
  );
}
