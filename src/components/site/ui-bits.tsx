import { Fragment, type ReactNode } from "react";
import { ArrowRight, ChevronsRight } from "lucide-react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

/* ---------------- primary pill CTA ---------------- */

export function PrimaryCta({
  main,
  sub,
  onClick,
  className,
  size = "md",
  type = "button",
}: {
  main: string;
  sub?: string;
  onClick?: () => void;
  className?: string;
  size?: "md" | "lg";
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "group relative inline-flex cursor-pointer rounded-full cta-ring transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0",
        className,
      )}
    >
      <span
        className={cn(
          "flex w-full items-center gap-3 rounded-full cta-surface pl-5 pr-1.5 text-ink-foreground",
          size === "lg" ? "h-[46px]" : "h-[38px]",
        )}
      >
        <span className="flex flex-col justify-center text-left">
          <span
            className={cn(
              "font-display font-semibold leading-none tracking-[-0.012em]",
              size === "lg" ? "text-[13.5px]" : "text-[12.5px]",
            )}
          >
            {main}
          </span>
          {sub ? (
            <span className="mt-[3px] text-[10px] leading-none text-ink-foreground/60">{sub}</span>
          ) : null}
        </span>
        <span
          className={cn(
            "ml-auto grid shrink-0 place-items-center rounded-full cta-arrow transition-transform duration-300 group-hover:translate-x-0.5",
            size === "lg" ? "size-8" : "size-7",
          )}
        >
          <ArrowRight
            className={size === "lg" ? "size-[15px]" : "size-3.5"}
            strokeWidth={2.2}
            aria-hidden
          />
        </span>
      </span>
    </button>
  );
}

/* ---------------- dark secondary pill ---------------- */

export function DarkCta({
  children,
  href,
  onClick,
  className,
  size = "md",
  variant = "dark",
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  size?: "md" | "lg";
  variant?: "dark" | "glass";
}) {
  const glass = variant === "glass";

  const cls = cn(
    "group inline-flex cursor-pointer rounded-full transition-transform duration-300 hover:-translate-y-0.5",
    glass ? "cta-glass" : "cta-ring-quiet",
    className,
  );

  const inner = cn(
    "flex w-full items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em]",
    glass ? "cta-glass-surface text-ink" : "cta-surface text-ink-foreground",
    size === "lg" ? "h-[46px] px-5 text-[13px]" : "h-[38px] px-4 text-[12.5px]",
  );

  if (href) {
    return (
      <a href={href} className={cls}>
        <span className={inner}>
          {children}
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            strokeWidth={2.2}
            aria-hidden
          />
        </span>
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls}>
      <span className={inner}>
        {children}
        <ArrowRight
          className="size-3.5 transition-transform group-hover:translate-x-0.5"
          strokeWidth={2.2}
          aria-hidden
        />
      </span>
    </button>
  );
}

/* ---------------- arrow pills (steps / offer facts) ---------------- */

export type PillItem = { k?: string; t: string; icon?: ReactNode };

export function ArrowPills({
  items,
  className,
  align = "start",
}: {
  items: PillItem[];
  className?: string | undefined;
  align?: "start" | "center" | undefined;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2",
        align === "center" ? "justify-center" : "justify-start",
        className,
      )}
    >
      {items.map((item, i) => (
        <Fragment key={`${item.k ?? ""}-${item.t}`}>
          {i > 0 ? (
            <ChevronsRight
              className="hidden size-3.5 shrink-0 text-muted-foreground/50 sm:block"
              strokeWidth={2.5}
            />
          ) : null}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/70 px-3 py-1.5 text-[11px] font-medium text-muted-foreground shadow-2xs backdrop-blur-sm">
            {item.icon}
            {item.k ? <span className="mono-label text-[9px] text-ink/60">{item.k}</span> : null}
            {item.t}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

const STEPS: PillItem[] = [
  { k: "STEP 1", t: "Claim free site" },
  { k: "STEP 2", t: "We build it" },
  { k: "STEP 3", t: "Go live" },
];

export function StepPills({ className }: { className?: string }) {
  return <ArrowPills items={STEPS} align="center" className={className} />;
}

/* ---------------- page structure: rails + section rules ---------------- */

/**
 * Hairline rails that frame the content column for the whole page, the way
 * undertone draws its rectangles. Purely decorative, sits behind every section.
 */
export function PageRails({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 flex justify-center", className)}
    >
      <div className="h-full w-full max-w-[1180px] border-x border-border/60" />
    </div>
  );
}

/**
 * A hairline divider with a small centered mono chip. Replaces the hard
 * background cuts between sections so the page reads as one continuous canvas.
 */
export function SectionRule({ label, className }: { label?: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative mx-auto w-full max-w-[1180px] pt-10 pb-8 sm:pt-14 sm:pb-10",
        className,
      )}
    >
      <div className="relative h-px w-full bg-border/70">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {label ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-[3px] shadow-2xs">
              <span className="size-1 rounded-full bg-primary/70" />
              <span className="mono-label text-[9px] text-muted-foreground">{label}</span>
            </span>
          ) : (
            <span className="block size-1.5 rounded-full border border-border bg-card" />
          )}
        </span>
      </div>
    </div>
  );
}

/* ---------------- section bits ---------------- */

export function MonoLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("mono-label text-muted-foreground", className)}>{children}</span>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
      <span className="size-1.5 rounded-full bg-primary" />
      <span className="mono-label text-[10px] text-ink/70">{children}</span>
    </span>
  );
}

export function SectionHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <h2
      className={cn(
        "display-tight text-[clamp(2rem,4.4vw,3.4rem)] text-balance text-ink",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/* one shared intro block so every section opens the same way */
export function SectionIntro({
  eyebrow,
  children,
  sub,
  align = "center",
  className,
}: {
  eyebrow?: string;
  children: ReactNode;
  sub?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div className={cn("max-w-2xl", centered ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <SectionHeading className={eyebrow ? "mt-4" : undefined}>{children}</SectionHeading>
      {sub ? (
        <p
          className={cn(
            "mt-4 text-[14.5px] leading-relaxed text-muted-foreground text-pretty sm:text-[15.5px]",
            centered && "mx-auto",
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}

/* oversized faint word behind a band — the taffy signature */
export function GiantWord({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 hidden justify-center overflow-hidden opacity-70 lg:flex",
        className,
      )}
    >
      <span className="giant-word text-[clamp(4rem,10vw,9rem)]">{children}</span>
    </div>
  );
}

/* ---------------- scroll reveal ---------------- */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={cn("transition-all duration-700 ease-out will-change-transform", className)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(18px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ---------------- page preview mockup ---------------- */

export type Tint = "lavender" | "mint" | "sand" | "sky" | "rose" | "slate";

const TINT_BG: Record<Tint, string> = {
  lavender: "bg-tint-lavender",
  mint: "bg-tint-mint",
  sand: "bg-tint-sand",
  sky: "bg-tint-sky",
  rose: "bg-tint-rose",
  slate: "bg-tint-slate",
};

const TINT_SOFT: Record<Tint, string> = {
  lavender: "bg-tint-lavender/60",
  mint: "bg-tint-mint/60",
  sand: "bg-tint-sand/60",
  sky: "bg-tint-sky/60",
  rose: "bg-tint-rose/60",
  slate: "bg-tint-slate/60",
};

function Chrome() {
  return (
    <div className="flex items-center gap-1.5 border-b border-border/70 bg-surface-2 px-3 py-2">
      <span className="size-1.5 rounded-full bg-border" />
      <span className="size-1.5 rounded-full bg-border" />
      <span className="size-1.5 rounded-full bg-border" />
      <span className="ml-2 h-2 flex-1 rounded-full bg-border/60" />
    </div>
  );
}

export function PagePreview({
  tint = "lavender",
  variant = "site",
  className,
}: {
  tint?: Tint;
  variant?: "site" | "tall";
  className?: string;
}) {
  if (variant === "tall") {
    return (
      <div className={cn("overflow-hidden rounded-[18px] border border-border bg-card", className)}>
        <Chrome />
        <div className="p-2.5">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-8 rounded-full bg-ink/70" />
            <span className="h-1.5 w-3 rounded-full bg-border" />
          </div>
          <div className={cn("mt-2.5 rounded-xl p-2.5", TINT_BG[tint])}>
            <span className="block h-2 w-11/12 rounded-full bg-ink/85" />
            <span className="mt-1 block h-2 w-3/5 rounded-full bg-ink/85" />
            <span className="mt-2 block h-1 w-4/5 rounded-full bg-ink/25" />
            <span className="mt-1 block h-1 w-2/3 rounded-full bg-ink/20" />
            <span className="mt-2.5 block h-3.5 w-16 rounded-full bg-primary" />
          </div>
          <div className="mt-2 space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 rounded-lg border border-border/70 p-1.5"
              >
                <span className={cn("size-3 rounded-[4px]", TINT_SOFT[tint])} />
                <span className="h-1 flex-1 rounded-full bg-border" />
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-lg bg-ink p-2">
            <span className="block h-1 w-3/4 rounded-full bg-ink-foreground/70" />
            <span className="mt-1 block h-1 w-1/2 rounded-full bg-ink-foreground/40" />
            <span className="mt-2 block h-3 w-12 rounded-full bg-primary" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden rounded-[18px] border border-border bg-card", className)}>
      <Chrome />
      <div className="p-3">
        <div className="flex items-center justify-between">
          <span className="h-2 w-10 rounded-full bg-ink/80" />
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-5 rounded-full bg-border" />
            <span className="h-1.5 w-5 rounded-full bg-border" />
            <span className="h-1.5 w-5 rounded-full bg-border" />
            <span className="h-3 w-9 rounded-full bg-ink" />
          </div>
        </div>
        <div className={cn("mt-3 rounded-xl p-3.5", TINT_BG[tint])}>
          <span className="block h-2.5 w-4/5 rounded-full bg-ink/85" />
          <span className="mt-1.5 block h-2.5 w-1/2 rounded-full bg-ink/85" />
          <span className="mt-2.5 block h-1 w-3/4 rounded-full bg-ink/25" />
          <span className="mt-1 block h-1 w-3/5 rounded-full bg-ink/20" />
          <div className="mt-3 flex items-center gap-2">
            <span className="h-4 w-16 rounded-full bg-primary" />
            <span className="h-4 w-11 rounded-full border border-ink/10 bg-card" />
          </div>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-lg border border-border/70 p-2">
              <span className={cn("block h-5 rounded-[4px]", TINT_SOFT[tint])} />
              <span className="mt-1.5 block h-1 w-4/5 rounded-full bg-border" />
              <span className="mt-1 block h-1 w-1/2 rounded-full bg-border/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
