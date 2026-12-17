import { ShieldCheck } from "lucide-react";

export function RiskReversal() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="relative overflow-hidden rounded-[26px] border border-ink/12 bg-card p-7 soft-card-lg sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-lavender/50 blur-3xl" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink text-ink-foreground">
            <ShieldCheck className="size-5" strokeWidth={2} />
          </span>
          <div>
            <span className="mono-label text-[9.5px] text-primary">Risk reversal</span>
            <h2 className="display-tight mt-2.5 text-[clamp(1.5rem,3vw,2.1rem)] text-balance text-ink">
              Our "Build First, Pay Later" promise.
            </h2>
            <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
              We build your site before you pay anything. If you don't love it, walk away. No
              invoice, no awkward calls. The preview stays up for 14 days, then it's removed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
