import { cn } from "@/lib/utils";

const SIZES = {
  sm: { text: "text-[19px]", mark: "size-6 rounded-[8px]" },
  md: { text: "text-[23px]", mark: "size-7 rounded-[9px]" },
  lg: { text: "text-[30px]", mark: "size-9 rounded-[11px]" },
} as const;

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: keyof typeof SIZES;
}) {
  const s = SIZES[size];

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className={cn(
          "grid shrink-0 place-items-center bg-linear-to-br from-primary to-tint-mint text-primary-foreground shadow-[0_8px_18px_-10px_oklch(0.55_0.2_262/0.9)]",
          s.mark,
        )}
      >
        <svg viewBox="0 0 24 24" className="size-[62%]" fill="currentColor" aria-hidden>
          <path d="M12 2.2c.5 3.9 1.9 5.3 5.8 5.8-3.9.5-5.3 1.9-5.8 5.8-.5-3.9-1.9-5.3-5.8-5.8 3.9-.5 5.3-1.9 5.8-5.8Z" />
          <path d="M17.4 14.6c.3 2.2 1.1 3 3.3 3.3-2.2.3-3 1.1-3.3 3.3-.3-2.2-1.1-3-3.3-3.3 2.2-.3 3-1.1 3.3-3.3Z" />
        </svg>
      </span>
      <span className="inline-flex items-baseline gap-[3px]">
        <span
          className={cn(
            "font-serif font-semibold italic leading-none tracking-[-0.045em] text-ink",
            s.text,
          )}
        >
          freelocal
        </span>
        <span
          aria-hidden
          className="translate-y-[-0.35em] text-[8px] font-semibold leading-none text-ink/55"
        >
          ®
        </span>
      </span>
    </span>
  );
}
