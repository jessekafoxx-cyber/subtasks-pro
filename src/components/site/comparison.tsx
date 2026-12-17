import { Check, Minus, X } from "lucide-react";

import { SectionHeading } from "./ui-bits";

type Cell = { text: string; mark: "yes" | "no" | "partial" };

const ROWS: { label: string; agency: Cell; diy: Cell; brand: Cell }[] = [
  {
    label: "Who builds it",
    agency: { text: "A designer or agency team", mark: "partial" },
    diy: { text: "You, inside a template editor", mark: "no" },
    brand: { text: "We do — from your brief", mark: "yes" },
  },
  {
    label: "Upfront cost",
    agency: { text: "$3,000–$10,000+ for the site", mark: "no" },
    diy: { text: "$0–$500, plus your time", mark: "partial" },
    brand: { text: "$0 — free custom build", mark: "yes" },
  },
  {
    label: "New pages",
    agency: { text: "$500–$2,000 each, weeks of waiting", mark: "no" },
    diy: { text: "You build them yourself", mark: "no" },
    brand: { text: "Unlimited, by description", mark: "yes" },
  },
  {
    label: "Built for local search",
    agency: { text: "No — SEO billed as a separate retainer", mark: "no" },
    diy: { text: "Basic, if you configure it yourself", mark: "partial" },
    brand: { text: "Yes — local SEO built in", mark: "yes" },
  },
  {
    label: "Leads connected",
    agency: { text: "Sometimes, as an extra fee", mark: "partial" },
    diy: { text: "Basic forms", mark: "partial" },
    brand: { text: "Inbox or CRM, included", mark: "yes" },
  },
  {
    label: "Time to launch",
    agency: { text: "4–8 weeks", mark: "no" },
    diy: { text: "Days to weeks of your own time", mark: "partial" },
    brand: { text: "48–72 hours", mark: "yes" },
  },
  {
    label: "Monthly cost",
    agency: { text: "$100+ hosting, plus retainers", mark: "no" },
    diy: { text: "$16–$49, plus your time", mark: "partial" },
    brand: { text: "$50 all-in", mark: "yes" },
  },
];

function Mark({ mark }: { mark: Cell["mark"] }) {
  if (mark === "yes") {
    return (
      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
        <Check className="size-2.5" strokeWidth={3} />
      </span>
    );
  }
  if (mark === "no") {
    return (
      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-alert-soft text-alert">
        <X className="size-2.5" strokeWidth={3} />
      </span>
    );
  }
  return (
    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-secondary text-muted-foreground">
      <Minus className="size-2.5" strokeWidth={3} />
    </span>
  );
}

export function Comparison() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="mono-label text-[10px] text-primary">The comparison</span>
          <SectionHeading className="mt-3 max-w-xl">
            Why business owners are switching.
          </SectionHeading>
        </div>
        <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
          Same outcome, a fraction of the cost — and none of the waiting.
        </p>
      </div>

      <div className="overflow-x-auto rounded-[22px] border border-border bg-card soft-card">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border">
              <th className="w-[26%] px-5 py-4">
                <span className="mono-label text-[9px] text-muted-foreground">Compare</span>
              </th>
              <th className="px-5 py-4">
                <span className="text-[12.5px] font-semibold text-muted-foreground">Agency</span>
              </th>
              <th className="px-5 py-4">
                <span className="text-[12.5px] font-semibold text-muted-foreground">
                  DIY builders (Wix / Squarespace)
                </span>
              </th>
              <th className="bg-primary/6 px-5 py-4">
                <span className="inline-flex items-center gap-2">
                  <span className="text-[12.5px] font-bold text-ink">Free Local Websites</span>
                  <span className="rounded-full bg-primary px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary-foreground">
                    Best
                  </span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.label} className="border-b border-border/70 last:border-b-0">
                <th scope="row" className="px-5 py-4 align-top">
                  <span className="text-[12.5px] font-semibold text-ink">{row.label}</span>
                </th>
                <td className="px-5 py-4 align-top">
                  <span className="flex items-start gap-2 text-[12.5px] leading-snug text-muted-foreground">
                    <Mark mark={row.agency.mark} />
                    {row.agency.text}
                  </span>
                </td>
                <td className="px-5 py-4 align-top">
                  <span className="flex items-start gap-2 text-[12.5px] leading-snug text-muted-foreground">
                    <Mark mark={row.diy.mark} />
                    {row.diy.text}
                  </span>
                </td>
                <td className="bg-primary/6 px-5 py-4 align-top">
                  <span className="flex items-start gap-2 text-[12.5px] font-medium leading-snug text-ink">
                    <Mark mark={row.brand.mark} />
                    {row.brand.text}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
