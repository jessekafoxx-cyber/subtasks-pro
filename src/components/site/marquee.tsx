import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Infinite horizontal marquee. Items are rendered twice so the -50% translate
 * loops seamlessly; each item carries its own right margin so both halves are
 * exactly the same width.
 */
export function Marquee({
  items,
  className,
  itemClassName,
  duration = 46,
  separator,
}: {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
  duration?: number;
  separator?: ReactNode;
}) {
  const doubled = [...items, ...items];

  return (
    <div className={cn("fade-x relative overflow-hidden", className)}>
      <div
        className="marquee-track flex w-max items-center"
        style={{ animationDuration: `${duration}s` }}
      >
        {doubled.map((item, index) => (
          <span
            key={index}
            className={cn("flex shrink-0 items-center gap-3 pr-3", itemClassName)}
            aria-hidden={index >= items.length}
          >
            {item}
            {separator ?? <span className="size-1 rounded-full bg-ink/20" />}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Small mono tag used inside marquees. */
export function MarqueeTag({ children }: { children: ReactNode }) {
  return (
    <span className="whitespace-nowrap rounded-full border border-border bg-card/70 px-3 py-1.5 text-[11.5px] font-medium text-muted-foreground">
      {children}
    </span>
  );
}
