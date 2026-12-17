import { Sparkles } from "lucide-react";

import { useBuildForm } from "./build-form";
import { PrimaryCta, StepPills } from "./ui-bits";

export function Hero() {
  const { open } = useBuildForm();

  return (
    <section id="top" className="hero-wash relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
      <div className="mx-auto max-w-5xl px-5 pb-4 pt-14 text-center sm:px-6 sm:pt-20">
        <div className="rise-in inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/80 px-3.5 py-1.5 shadow-[0_8px_24px_-20px_oklch(0.5_0.222_293.5/0.6)] backdrop-blur-sm">
          <Sparkles className="size-3.5 text-primary" strokeWidth={2.4} />
          <span className="text-[11.5px] font-medium tracking-tight text-ink/80 sm:text-[12px]">
            Free custom website · <span className="font-semibold text-primary">$50/mo</span>{" "}
            unlimited pages
          </span>
        </div>

        <h1 className="display-tight mx-auto mt-7 max-w-5xl text-[clamp(2.35rem,5.4vw,4rem)] text-balance text-ink">
          We'll build your website free.
          <br className="hidden sm:block" /> Then launch unlimited pages for{" "}
          <span className="text-primary">$50/mo.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-relaxed text-muted-foreground text-pretty sm:text-[16.5px]">
          We design your custom, conversion-ready website at no cost. After that, every page your
          business needs is one sentence away. Describe it, and it's built.
        </p>

        <div className="mt-9 flex flex-col items-center gap-5">
          <PrimaryCta
            size="lg"
            main="Build My Website Free"
            sub="You don't pay a thing unless you love it"
            onClick={open}
            className="w-full max-w-sm sm:w-auto"
          />
          <StepPills />
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 backdrop-blur-sm">
            <span className="relative flex size-2 items-center justify-center">
              <span className="pulse-dot absolute size-2 rounded-full bg-signal" />
              <span className="size-1 rounded-full bg-signal" />
            </span>
            <span className="text-[11px] font-medium text-muted-foreground">
              Free builds are limited each month
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
