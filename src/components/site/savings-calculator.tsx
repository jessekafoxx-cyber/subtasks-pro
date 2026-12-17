import { useMemo, useState } from "react";
import { Check, X } from "lucide-react";

import { Slider } from "@/components/ui/slider";
import { SectionHeading } from "./ui-bits";

const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const AGENCY_LIST = [
  "Upfront design fees",
  "Hosting billed per site",
  "Paying for every edit",
  "Weeks of waiting",
];

const BRAND_LIST = [
  "$0 upfront build",
  "Unlimited pages",
  "Unlimited edits",
  "Live in 48–72 hours",
];

export function SavingsCalculator() {
  const [pages, setPages] = useState(4);
  const [price, setPrice] = useState(3000);

  const agencyTotal = useMemo(() => pages * price + 100 * 12, [pages, price]);
  const brandTotal = 50 * 12;
  const savings = Math.max(agencyTotal - brandTotal, 0);

  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="overflow-hidden rounded-[26px] border border-border bg-card soft-card-lg">
        <div className="grid gap-0 lg:grid-cols-[1fr_1.05fr]">
          <div className="border-b border-border p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <span className="mono-label text-[10px] text-primary">The math</span>
            <SectionHeading className="mt-3 text-[clamp(1.7rem,3.2vw,2.4rem)]">
              See what you'd pay anywhere else
            </SectionHeading>

            <div className="mt-8 space-y-7">
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="pages" className="text-[13px] font-medium text-ink">
                    How many websites or landing pages do you need?
                  </label>
                  <span className="font-display text-[15px] font-bold text-ink">
                    {pages >= 10 ? "10+" : pages}
                  </span>
                </div>
                <Slider
                  id="pages"
                  className="mt-3.5"
                  min={1}
                  max={10}
                  step={1}
                  value={[pages]}
                  onValueChange={(next) => setPages(next[0] ?? 1)}
                  aria-label="Number of pages"
                />
                <div className="mt-2 flex justify-between text-[10.5px] text-muted-foreground">
                  <span>1</span>
                  <span>10+</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="price" className="text-[13px] font-medium text-ink">
                    What would a designer charge per page?
                  </label>
                  <span className="font-display text-[15px] font-bold text-ink">
                    {money(price)}
                  </span>
                </div>
                <Slider
                  id="price"
                  className="mt-3.5"
                  min={1000}
                  max={6000}
                  step={250}
                  value={[price]}
                  onValueChange={(next) => setPrice(next[0] ?? 3000)}
                  aria-label="Designer price per page"
                />
                <div className="mt-2 flex justify-between text-[10.5px] text-muted-foreground">
                  <span>$1,000</span>
                  <span>$6,000</span>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-signal/25 bg-signal-soft px-4 py-3">
              <span className="mono-label text-[8.5px] text-ink/60">You'd keep</span>
              <p className="mt-1 font-display text-[26px] font-extrabold tracking-tight text-ink">
                {money(savings)}{" "}
                <span className="text-[13px] font-semibold text-muted-foreground">in year one</span>
              </p>
            </div>
          </div>

          <div className="grid gap-3 bg-surface-2/50 p-6 sm:p-8">
            <div className="rounded-[20px] border border-border bg-card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="mono-label text-[8.5px] text-muted-foreground">
                    Typical agency
                  </span>
                  <p className="mt-1.5 font-display text-[28px] font-extrabold leading-none tracking-tight text-ink">
                    {money(agencyTotal)}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">year one, all in</p>
                </div>
                <span className="rounded-full border border-alert/25 bg-alert-soft px-2.5 py-1 text-[10px] font-semibold text-alert">
                  {money(agencyTotal - brandTotal)} more
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {AGENCY_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[12.5px] text-muted-foreground"
                  >
                    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-alert-soft text-alert">
                      <X className="size-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-primary/30 bg-card p-5 ring-4 ring-primary/8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="mono-label text-[8.5px] text-primary">Free Local Websites</span>
                  <p className="mt-1.5 font-display text-[28px] font-extrabold leading-none tracking-tight text-ink">
                    {money(brandTotal)}
                    <span className="text-[13px] font-semibold text-muted-foreground"> /year</span>
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    $50/month, nothing upfront
                  </p>
                </div>
                <span className="rounded-full bg-signal px-2.5 py-1 text-[10px] font-bold text-primary-foreground">
                  $0 build
                </span>
              </div>
              <ul className="mt-4 space-y-2">
                {BRAND_LIST.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[12.5px] text-ink">
                    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                      <Check className="size-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
