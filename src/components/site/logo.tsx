import { cn } from "@/lib/utils";

const SIZES = {
  sm: "text-[19px]",
  md: "text-[23px]",
  lg: "text-[30px]",
} as const;

export function Logo({
  className,
  size = "md",
}: {
  className?: string;
  size?: keyof typeof SIZES;
}) {
  return (
    <span className={cn("inline-flex items-baseline gap-[3px]", className)}>
      <span
        className={cn(
          "font-serif font-semibold italic leading-none tracking-[-0.045em] text-ink",
          SIZES[size],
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
  );
}
