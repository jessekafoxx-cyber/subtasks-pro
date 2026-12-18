import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Cycles a single word inside a headline. The words are stacked on top of each
 * other and the container width animates to the active word, so the rest of the
 * line stays snug and never jumps.
 */
export function RotatingWord({
  words,
  interval = 2600,
  className,
  wordClassName,
  stable = false,
}: {
  words: string[];
  interval?: number;
  className?: string;
  wordClassName?: string;
  /** hold the widest word's width so surrounding text never shifts */
  stable?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [widths, setWidths] = useState<number[]>([]);
  const refs = useRef<Array<HTMLSpanElement | null>>([]);

  // measure each word so the container can animate to the active one
  useEffect(() => {
    const measure = () => {
      setWidths(refs.current.map((el) => (el ? Math.ceil(el.getBoundingClientRect().width) : 0)));
    };

    measure();
    window.addEventListener("resize", measure);
    if (typeof document !== "undefined" && document.fonts) {
      void document.fonts.ready.then(measure).catch(() => undefined);
    }

    return () => window.removeEventListener("resize", measure);
  }, [words]);

  useEffect(() => {
    if (words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);

    return () => window.clearInterval(id);
  }, [interval, words.length]);

  const activeWidth = widths[index];
  const maxWidth = widths.length ? Math.max(...widths) : 0;
  const slotWidth = stable ? maxWidth : activeWidth;

  return (
    <span
      className={cn(
        "relative inline-block align-baseline transition-[width] duration-500",
        EASE,
        className,
      )}
      style={slotWidth ? { width: `${slotWidth}px` } : undefined}
    >
      {/* in-flow spacer: keeps the line height + baseline stable */}
      <span aria-hidden="true" className="invisible whitespace-nowrap">
        {words[index]}
      </span>

      {words.map((word, i) => {
        const active = i === index;
        return (
          <span
            key={word}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-hidden="true"
            className={cn(
              "absolute left-0 top-0 whitespace-nowrap transition-all duration-500",
              EASE,
              active ? "translate-y-0 opacity-100 blur-0" : "-translate-y-2 opacity-0 blur-[3px]",
              wordClassName,
            )}
          >
            {word}
          </span>
        );
      })}

      <span className="sr-only">{words[index]}</span>
    </span>
  );
}
