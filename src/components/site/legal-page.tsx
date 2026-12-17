import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { Logo } from "@/components/site/logo";

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="hero-wash border-b border-border">
        <div className="mx-auto max-w-2xl px-5 py-12 sm:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[12.5px] text-muted-foreground transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" /> Back to site
          </Link>
          <div className="mt-8">
            <Logo />
          </div>
          <h1 className="display-tight mt-8 text-[clamp(2rem,4.5vw,2.8rem)] text-ink">{title}</h1>
          <p className="mono-label mt-3 text-[9px] text-muted-foreground">Last updated {updated}</p>
          <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">{intro}</p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-5 py-12 sm:px-8">
        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-[16px] font-bold tracking-tight text-ink">
                {section.heading}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-border pt-6 text-[11.5px] text-muted-foreground">
          Questions about this page? Email{" "}
          <a
            href="mailto:hello@freelocalwebsites.com"
            className="font-medium text-ink underline decoration-border underline-offset-4"
          >
            hello@freelocalwebsites.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
