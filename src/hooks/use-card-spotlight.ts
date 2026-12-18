import { useEffect } from "react";

/**
 * Undertone-style rectangle treatment: a single delegated listener writes the
 * pointer position into `--mx` / `--my` on whichever card the cursor is over.
 * The card's own background stack reads those vars, so the soft glow follows
 * the cursor without any per-card React state or re-renders.
 */
const SELECTOR = ".taffy-card, .price-card, .price-card-glass, .rect-card";

export function useCardSpotlight() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let pending: { el: HTMLElement; x: number; y: number } | null = null;

    const flush = () => {
      frame = 0;
      if (!pending) return;
      const { el, x, y } = pending;
      pending = null;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };

    const onMove = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const el = target?.closest?.(SELECTOR) as HTMLElement | null;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      pending = { el, x: event.clientX - rect.left, y: event.clientY - rect.top };
      if (!frame) frame = window.requestAnimationFrame(flush);
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
