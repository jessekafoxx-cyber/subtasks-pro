import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useSession } from "@/hooks/use-session";
import { useBuildForm } from "./build-form";
import { Logo } from "./logo";

const LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useBuildForm();
  const { session, ready } = useSession();
  const signedIn = ready && Boolean(session);

  return (
    <div className="sticky top-3 z-40 px-4 sm:px-6">
      <nav className="mx-auto flex max-w-6xl items-center gap-2 rounded-full border border-border/80 bg-card/85 px-2 py-2 shadow-[0_18px_44px_-30px_oklch(0.2_0.022_265/0.55)] backdrop-blur-xl">
        <a href="#top" className="shrink-0 pl-1.5" aria-label="Free Local Websites home">
          <Logo />
        </a>

        {/* links — centered inside the same pill */}
        <div className="mx-auto hidden items-center gap-0.5 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={signedIn ? "/account" : "/login"}
            className="hidden rounded-full border border-border bg-card px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-secondary sm:inline-flex"
          >
            {signedIn ? "My account" : "Login"}
          </a>
          <button
            type="button"
            onClick={open}
            className="group cursor-pointer whitespace-nowrap rounded-full cta-ring transition-transform hover:-translate-y-px"
          >
            <span className="flex h-9 items-center gap-2 rounded-full cta-surface px-3.5 text-[11.5px] font-semibold text-ink-foreground sm:px-4 sm:text-[12.5px]">
              Claim Free Website
              <span className="hidden size-6 place-items-center rounded-full cta-arrow transition-transform group-hover:translate-x-0.5 sm:grid">
                <ArrowRight className="size-3" strokeWidth={2.2} aria-hidden />
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="grid size-9 cursor-pointer place-items-center rounded-full border border-border bg-card text-ink lg:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <div
        className={cn(
          "mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-border bg-card/95 backdrop-blur-xl transition-all duration-300 lg:hidden",
          menuOpen
            ? "max-h-80 opacity-100 shadow-lg"
            : "pointer-events-none max-h-0 border-transparent opacity-0",
        )}
      >
        <div className="flex flex-col p-2">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-secondary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={signedIn ? "/account" : "/login"}
            onClick={() => setMenuOpen(false)}
            className="rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
          >
            {signedIn ? "My account" : "Login"}
          </a>
        </div>
      </div>
    </div>
  );
}
