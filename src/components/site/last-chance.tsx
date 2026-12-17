import { useBuildForm } from "./build-form";
import { PrimaryCta, StepPills } from "./ui-bits";

export function LastChance() {
  const { open } = useBuildForm();

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="hero-wash relative overflow-hidden rounded-[28px] border border-border px-6 py-12 text-center sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/25 to-transparent" />
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 backdrop-blur-sm">
          <span className="pulse-dot size-1.5 rounded-full bg-signal" />
          <span className="mono-label text-[9px] text-ink/70">15 spots left this month</span>
        </span>

        <h2 className="display-tight mx-auto mt-6 max-w-2xl text-[clamp(2rem,4.6vw,3.2rem)] text-balance text-ink">
          Free builds are <span className="serif-accent text-primary">limited</span> each month.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground text-pretty">
          Every free site is designed and built by hand before it goes live, so we only take on 15 a
          month. When the spots are gone, the next free build opens on the 1st. Claim yours now and
          you're in this month's queue.
        </p>

        <div className="mt-8 flex flex-col items-center gap-5">
          <PrimaryCta
            size="lg"
            main="Build My Website Free"
            sub="You don't pay a thing unless you love it"
            onClick={open}
            className="w-full max-w-sm sm:w-auto"
          />
          <StepPills />
        </div>
      </div>
    </section>
  );
}
