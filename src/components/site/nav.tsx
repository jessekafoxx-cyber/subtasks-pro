import { useState } from "react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useBuildForm } from "./build-form";
import { Logo } from "./logo";

const LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "What you need", href: "#start" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useBuildForm();

  return (
    <div className="sticky top-3 z-40 px-4 sm:px-6">
      <nav className="mx-auto flex max-w-5xl items-center gap-3 rounded-full border border-border bg-card/85 px-3 py-2 shadow-[0_10px_30px_-24px_oklch(0.19_0.005_285/0.4)] backdrop-blur-xl">
        <a href="#top" className="shrink-0 pl-2" aria-label="Free Local Websites home">
          <Logo />
        </a>

        <div className="mx-auto hidden items-center gap-1 lg:flex">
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
            href="/login"
            className="hidden rounded-full border border-border bg-card px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-secondary sm:inline-flex"
          >
            Login
          </a>
          <button
            type="button"
            onClick={open}
            className="cursor-pointer whitespace-nowrap rounded-full bg-ink px-3 py-2.5 text-[11.5px] font-semibold text-ink-foreground transition-all hover:-translate-y-px hover:opacity-90 sm:px-5 sm:text-[13px]"
          >
            Claim Free Build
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
          "mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-border bg-card/95 backdrop-blur-xl transition-all duration-300 lg:hidden",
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
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="rounded-2xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary"
          >
            Login
          </a>
        </div>
      </div>
    </div>
  );
}
