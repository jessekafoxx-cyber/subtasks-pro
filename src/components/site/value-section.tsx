import {
  Infinity as InfinityIcon,
  Inbox,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Target,
} from "lucide-react";

import { SectionHeading } from "./ui-bits";

const FEATURES = [
  {
    icon: Target,
    title: "Built to convert",
    body: "Clear offer, proof, objections handled, one obvious next step on every page.",
  },
  {
    icon: Smartphone,
    title: "Mobile + desktop ready",
    body: "Designed at every breakpoint, tested on real devices before it goes live.",
  },
  {
    icon: Inbox,
    title: "Leads go straight to you",
    body: "New enquiries land in your inbox or CRM the moment they're submitted.",
  },
  {
    icon: ShieldCheck,
    title: "Hosting, security, domain",
    body: "SSL, uptime, backups and your domain — all handled, nothing to configure.",
  },
  {
    icon: Search,
    title: "SEO basics built in",
    body: "Clean structure, metadata, sitemaps and speed scores that don't embarrass you.",
  },
  {
    icon: InfinityIcon,
    title: "Unlimited edits",
    body: "Ask for a change in plain English. It's done, usually before your coffee cools.",
  },
];

export function ValueSection() {
  return (
    <section id="value" className="scroll-mt-24 mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="flex flex-col items-center text-center">
        <div className="flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-border bg-card soft-card sm:flex-row sm:items-center">
          <div className="flex-1 px-5 py-3.5 text-left">
            <span className="mono-label text-[8.5px] text-muted-foreground">Result</span>
            <p className="mt-1 text-[13px] font-semibold leading-snug text-ink">
              41 booked calls in month one
            </p>
          </div>
          <div className="flex items-center gap-3 border-t border-border px-5 py-3.5 sm:border-l sm:border-t-0">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-tint-lavender text-[11px] font-bold text-ink">
              MR
            </span>
            <div className="text-left">
              <div className="flex items-center gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-3 fill-signal text-signal" />
                ))}
              </div>
              <p className="mt-0.5 text-[11.5px] leading-snug text-muted-foreground">
                "Live in 3 days, start to finish."
              </p>
            </div>
          </div>
        </div>

        <SectionHeading className="mt-8 max-w-3xl">
          Built to bring in <span className="serif-accent text-primary">local customers,</span> not
          just to look pretty.
        </SectionHeading>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground text-pretty sm:text-[16px]">
          Every page uses proven conversion structure — clear offer, proof, objections handled, one
          obvious next step — with premium design that never feels cheap.
        </p>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="group rounded-[20px] border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/12 soft-card"
          >
            <span className="grid size-9 place-items-center rounded-xl border border-border bg-surface-2 text-ink transition-colors group-hover:border-primary/25 group-hover:bg-primary/8 group-hover:text-primary">
              <feature.icon className="size-4" strokeWidth={2} />
            </span>
            <h3 className="mt-4 font-display text-[15.5px] font-bold tracking-tight text-ink">
              {feature.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              {feature.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
