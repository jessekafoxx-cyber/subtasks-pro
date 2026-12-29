import { useState } from "react";
import { ArrowRight, Lock, X } from "lucide-react";

import { useBuildForm } from "./build-form";

export function TopBar() {
  const [visible, setVisible] = useState(true);
  const { open } = useBuildForm();

  if (!visible) return null;

  return (
    <div className="relative z-50 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-1.5 py-2.5 pl-4 pr-10 sm:flex-row sm:justify-center sm:gap-3 sm:px-6">
        <p className="text-center text-[12px] leading-snug sm:text-[13px]">
          <span className="font-semibold">Only 15 free website builds left this month.</span>{" "}
          <button
            type="button"
            onClick={open}
            className="group inline-flex cursor-pointer items-center gap-1 font-semibold text-primary-foreground/90 underline decoration-primary/60 underline-offset-4 transition-colors hover:text-primary-foreground"
          >
            Claim yours
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </p>

        <span aria-hidden className="hidden h-3.5 w-px shrink-0 bg-ink-foreground/25 sm:block" />

        <p className="flex items-center gap-1.5 text-center text-[11.5px] leading-snug text-ink-foreground/70 sm:text-[12.5px]">
          <Lock className="size-3 shrink-0 text-ink-foreground/50" strokeWidth={2.4} aria-hidden />
          <span>
            <span className="font-semibold text-ink-foreground">$50/mo locked in</span> for our
            first 100 customers. It goes to{" "}
            <span className="font-semibold text-ink-foreground">$100/mo</span> after that.
          </span>
        </p>

        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute top-2 right-3 grid size-7 cursor-pointer place-items-center rounded-full text-ink-foreground/50 transition-colors hover:bg-ink-foreground/10 hover:text-ink-foreground sm:top-1/2 sm:right-5 sm:-translate-y-1/2"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
