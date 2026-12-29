import { cn } from "@/lib/utils";

export const LOGO_ASSETS = {
  /** Blue squircle app icon with white "lo" pin mark */
  appIconBlue:
    "https://vibe.filesafe.space/1797476885073986380/attachments/42d832e9-eef5-4a3e-b9d2-563d3d571bc7.png",
  /** Dark squircle app icon with blue gradient "lo" pin mark */
  appIconDark:
    "https://vibe.filesafe.space/1797476885073986380/attachments/387aee54-da53-4192-aafc-523c137e30bb.png",
  /** Transparent pin mark (dark "l" + blue gradient "o" pin) */
  markTransparent:
    "https://vibe.filesafe.space/1797476885073986380/attachments/db8da1fc-2cec-4008-8b03-a648bd0597ee.png",
  /** Full horizontal wordmark for light backgrounds (dark navy/ink text) */
  wordmarkDark:
    "https://vibe.filesafe.space/1797476885073986380/attachments/3880023a-14e6-4310-b646-c4f98c640c26.png",
  /** Full horizontal wordmark for dark backgrounds (white text) */
  wordmarkLight:
    "https://vibe.filesafe.space/1797476885073986380/attachments/6c11b6e9-5ffe-4331-9fb2-a99b164f0701.png",
} as const;

const SIZES = {
  sm: {
    icon: "size-6 rounded-[7px]",
    wordmark: "h-[18px]",
  },
  md: {
    icon: "size-7 sm:size-[29px] rounded-[8px]",
    wordmark: "h-[20px] sm:h-[23px]",
  },
  lg: {
    icon: "size-9 sm:size-10 rounded-[10px]",
    wordmark: "h-[26px] sm:h-[29px]",
  },
} as const;

export function Logo({
  className,
  size = "md",
  variant = "dark",
  showIcon = true,
}: {
  className?: string;
  size?: keyof typeof SIZES;
  variant?: "dark" | "light";
  showIcon?: boolean;
}) {
  const s = SIZES[size];
  const wordmarkSrc = variant === "light" ? LOGO_ASSETS.wordmarkLight : LOGO_ASSETS.wordmarkDark;

  return (
    <span className={cn("inline-flex items-center gap-2 sm:gap-2.5", className)}>
      {showIcon && (
        <img
          src={LOGO_ASSETS.appIconBlue}
          alt=""
          aria-hidden="true"
          className={cn(
            "shrink-0 object-contain shadow-[0_4px_12px_-4px_oklch(0.55_0.2_262/0.4)]",
            s.icon,
          )}
        />
      )}
      <img
        src={wordmarkSrc}
        alt="Free Local Websites"
        className={cn("w-auto object-contain", s.wordmark)}
      />
    </span>
  );
}

export function LogoIcon({
  className,
  size = "md",
  variant = "blue",
}: {
  className?: string;
  size?: keyof typeof SIZES;
  variant?: "blue" | "dark" | "transparent";
}) {
  const s = SIZES[size];
  const src =
    variant === "dark"
      ? LOGO_ASSETS.appIconDark
      : variant === "transparent"
        ? LOGO_ASSETS.markTransparent
        : LOGO_ASSETS.appIconBlue;

  return (
    <img
      src={src}
      alt="Free Local Websites"
      className={cn(
        "shrink-0 object-contain",
        variant !== "transparent" && "shadow-[0_4px_12px_-4px_oklch(0.55_0.2_262/0.4)]",
        s.icon,
        className,
      )}
    />
  );
}
