import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { PrimaryCta } from "@/components/site/ui-bits";
import { PLANS, selectPlan } from "@/lib/plans";

export const Route = createFileRoute("/upgrade")({
  head: () => ({
    meta: [
      { title: "CRM + Email + SMS + Automations — Free Local Websites" },
      {
        name: "description",
        content:
          "Add CRM, email, SMS and automations to your Free Local Websites site for $97/mo so every lead is followed up automatically.",
      },
      { property: "og:title", content: "CRM + Email + SMS + Automations — Free Local Websites" },
      {
        property: "og:description",
        content:
          "Follow up with every lead automatically for $97/mo on top of your Unlimited Plan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: UpgradePage,
});

const INCLUDED = [
  "A CRM with every lead, call and booking in one place",
  "Email sequences that follow up while you sleep",
  "SMS reminders and no-show recovery",
  "Automations for quotes, onboarding and reviews",
  "Pipeline views so you know what's actually live",
];

function UpgradePage() {
  return (
    <div className="min-h-screen bg-background">
        <div className="hero-wash">
          <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[12.5px] text-muted-foreground transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-3.5" /> Back to site
            </Link>
            <div className="mt-8 flex items-center justify-between">
              <Logo />
              <span className="mono-label text-[9px] text-muted-foreground">Add-on</span>
            </div>
            <h1 className="display-tight mt-8 max-w-xl text-[clamp(2rem,5vw,3rem)] text-balance text-ink">
              Every lead followed up, automatically.
            </h1>
            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
              Your site brings the leads in. This layer makes sure none of them go cold — CRM,
              email, SMS and automations, on top of your Unlimited Plan.
            </p>
            <UpgradeCta />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
          <div className="rounded-[26px] border-2 border-primary/35 bg-card p-7 soft-card-lg sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="mono-label text-[9px] text-muted-foreground">Growth add-on</span>
                <p className="mt-2 font-display text-[42px] font-extrabold leading-none tracking-tighter text-ink">
                  $97
                  <span className="text-[15px] font-semibold tracking-normal text-muted-foreground">
                    /month
                  </span>
                </p>
                <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                  On top of the $50/mo Unlimited Plan
                </p>
              </div>
              <span className="rounded-full bg-signal-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-signal">
                No setup fee
              </span>
            </div>
            <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
              {INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <UpgradeCta full />
          </div>

          <Link
            to="/"
            className="mt-4 flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 text-[13px] font-medium text-ink transition-colors hover:bg-secondary"
          >
            Start with the free build instead
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
    </div>
  );
}

function UpgradeCta({ full = false }: { full?: boolean }) {
  const navigate = useNavigate();
  return (
    <PrimaryCta
      main="Add the growth layer"
      sub="$97/mo · on top of the Unlimited Plan"
      onClick={() => {
        selectPlan(PLANS.grow);
        navigate({ to: "/checkout" });
      }}
      size="lg"
      className={full ? "mt-7 w-full justify-between" : "mt-8"}
    />
  );
}
