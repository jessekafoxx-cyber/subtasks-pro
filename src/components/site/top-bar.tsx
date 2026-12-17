import { useState } from "react";
import { ArrowRight, X } from "lucide-react";

import { useBuildForm } from "./build-form";

export function TopBar() {
  const [visible, setVisible] = useState(true);
  const { open } = useBuildForm();

  if (!visible) return null;

  return (
    <div className="relative z-50 bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 py-2.5 pl-4 pr-10 sm:px-6">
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
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 grid size-7 cursor-pointer place-items-center rounded-full text-ink-foreground/50 transition-colors hover:bg-ink-foreground/10 hover:text-ink-foreground sm:right-5"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
