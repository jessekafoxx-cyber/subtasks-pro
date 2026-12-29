import { useSession } from "@/hooks/use-session";
import { Logo } from "./logo";
import { GiantWord } from "./ui-bits";

const LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Free training", href: "/free-training" },
  { label: "Login", href: "/login" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
];

export function Footer() {
  const { session, ready } = useSession();
  const signedIn = ready && Boolean(session);
  const links = LINKS.map((link) =>
    link.href === "/login" && signedIn ? { label: "My account", href: "/account" } : link,
  );

  return (
    <footer className="relative overflow-hidden">
      <div aria-hidden className="mx-auto h-px w-full max-w-[1180px] bg-border/70" />
      <GiantWord className="-top-6">free local</GiantWord>

      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <Logo size="lg" />
            <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
              Free custom websites for local businesses, then unlimited pages for $50/mo. Describe
              it, and it's built.
            </p>
            <a
              href="mailto:hello@freelocalwebsites.com"
              className="mt-4 inline-block text-[13px] font-medium text-ink underline decoration-border underline-offset-4 transition-colors hover:decoration-primary"
            >
              hello@freelocalwebsites.com
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2.5 sm:gap-x-14">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[13px] text-muted-foreground transition-colors hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="text-[11.5px] text-muted-foreground">
            © 2026 Free Local Websites®. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
