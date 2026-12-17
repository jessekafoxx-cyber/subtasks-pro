import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative grid size-8 shrink-0 place-items-center rounded-[10px] bg-ink",
        className,
      )}
      aria-hidden
    >
      <span className="flex flex-col items-start gap-[3px]">
        <span className="h-[3px] w-4 rounded-full bg-ink-foreground/90" />
        <span className="ml-[5px] h-[3px] w-[11px] rounded-full bg-primary" />
        <span className="ml-[5px] h-[3px] w-[7px] rounded-full bg-ink-foreground/50" />
      </span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 sm:gap-2.5", className)}>
      <LogoMark className="size-7 sm:size-8" />
      <span className="font-display text-[12.5px] font-extrabold tracking-tight text-ink sm:text-[16px]">
        Free Local Websites
      </span>
    </span>
  );
}
