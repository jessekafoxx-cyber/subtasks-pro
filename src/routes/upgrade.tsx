import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";

import { Logo } from "@/components/site/logo";
import { ToolkitBento } from "@/components/site/toolkit-bento";
import { DarkCta, PrimaryCta } from "@/components/site/ui-bits";
import { PLANS, selectPlan } from "@/lib/plans";

const TITLE = "Upgrade to CRM + Email + SMS for Just $97/Month — Free Local Websites";
const DESCRIPTION =
  "Automate your follow-up with CRM, email marketing, two-way SMS, and visual sales pipelines. Keep your $50/mo website benefits, activated within 24 hours with NC-based support.";

export const Route = createFileRoute("/upgrade")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: UpgradePage,
});

const INCLUDED = [
  "CRM with every lead, call, text and booking on one record",
  "Visual pipelines so nothing stalls after you send the quote",
  "Email marketing campaigns and newsletters from the same inbox",
  "Two-way SMS, reminders and missed-call text-back",
  "Automations for instant follow-up, review requests and rebooking",
  "AI reputation agents that answer customers and guard reviews",
];

const REPLACES = [
  "review software ($79/mo)",
  "email platform ($49/mo)",
  "SMS app ($65/mo)",
  "CRM ($99/mo)",
  "automation tool ($89/mo)",
  "pipeline spreadsheet",
];

const TRUST_POINTS = [
  "Keep your $50/mo website benefits",
  "Activated within 24 hours",
  "No contracts · Cancel anytime",
  "NC-based support team",
];

function UpgradePage() {
  const navigate = useNavigate();

  const handleUpgrade = () => {
    selectPlan(PLANS.grow);
    navigate({ to: "/checkout" });
  };

  const scrollToIncluded = () => {
    const el = document.getElementById("included");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top micro announcement bar */}
      <div className="border-b border-border bg-surface-2/80 px-4 py-2 text-center text-[11.5px] text-muted-foreground">
        <span className="font-semibold text-ink">EXISTING MEMBERS:</span> Add the complete growth
        engine to your website ·{" "}
        <button
          type="button"
          onClick={handleUpgrade}
          className="inline-flex items-center gap-1 font-semibold text-primary underline underline-offset-2 hover:text-ink"
        >
          Upgrade Now →
        </button>
      </div>

      <div className="hero-wash border-b border-border">
        <div className="mx-auto max-w-4xl px-5 pt-8 pb-14 sm:px-8 sm:pt-10">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[12.5px] text-muted-foreground transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-3.5" /> Back to site
            </Link>
            <span className="mono-label rounded-full border border-border bg-card px-2.5 py-1 text-[9px] text-muted-foreground">
              Growth Add-On
            </span>
          </div>

          <div className="mt-8 text-center sm:mt-10">
            <div className="mx-auto flex justify-center">
              <Logo />
            </div>

            {/* Eyebrow pill */}
            <div className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 shadow-2xs">
              <Sparkles className="size-3 text-signal" />
              <span className="mono-label text-[10px] font-bold text-ink">
                Turn Your Free Website Into A Lead-Generating Machine
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="display-tight mx-auto mt-5 max-w-3xl text-[clamp(2.1rem,5.5vw,3.4rem)] text-balance text-ink">
              Upgrade To CRM + Email + SMS For Just{" "}
              <span className="serif-accent text-signal">$97/Month.</span>
            </h1>

            {/* Subhead */}
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground sm:text-[16px]">
              Your website already captures leads. Now automate the follow-up with a full CRM, email
              marketing, two-way SMS, and visual sales pipelines — all built for local businesses,
              all for one flat $97/mo.
            </p>

            {/* CTA Buttons Row */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <PrimaryCta
                main="Upgrade My Account Now"
                sub="Live in 24 hours · Cancel anytime"
                onClick={handleUpgrade}
                size="lg"
              />
              <DarkCta onClick={scrollToIncluded} size="md">
                See Everything Included
              </DarkCta>
            </div>

            {/* Trust Badges Row */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              {TRUST_POINTS.map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink/80"
                >
                  <span className="grid size-4 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {point}
                </span>
              ))}
            </div>

            {/* MOST POPULAR UPGRADE Visual Card */}
            <div className="relative mx-auto mt-10 max-w-2xl">
              {/* Badge pinned to top */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-signal/40 bg-card px-3.5 py-1 shadow-sm">
                  <span className="size-1.5 rounded-full bg-signal animate-pulse" />
                  <span className="mono-label text-[9px] font-bold uppercase tracking-wider text-signal">
                    Most Popular Upgrade
                  </span>
                </span>
              </div>

              <div className="rounded-[24px] border-2 border-primary/30 bg-card/90 p-5 pt-7 text-left taffy-card soft-card-lg sm:p-7 sm:pt-8">
                <div className="grid gap-6 sm:grid-cols-2 sm:items-center">
                  {/* Left: Investment breakdown */}
                  <div className="border-b border-border pb-5 sm:border-b-0 sm:border-r sm:pr-6 sm:pb-0">
                    <p className="mono-label text-[9px] text-muted-foreground">
                      Total Monthly Investment
                    </p>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="font-display text-[44px] font-extrabold leading-none tracking-tight text-ink">
                        $97
                      </span>
                      <span className="text-[14px] font-semibold text-muted-foreground">
                        /month
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] leading-relaxed text-ink/80">
                      Includes your website, hosting & unlimited edits plus all 5 growth tools.
                    </p>
                    <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-signal-soft px-2.5 py-1 text-[10.5px] font-semibold text-signal">
                      <ShieldCheck className="size-3" />
                      Keep your $50/mo website perks
                    </div>
                  </div>

                  {/* Right: What You Add */}
                  <div className="space-y-2.5">
                    <p className="mono-label text-[9px] text-muted-foreground">What You Add</p>
                    <div className="flex flex-wrap gap-1.5">
                      {["CRM", "Email", "SMS", "Automations", "Pipelines"].map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-border bg-surface-2 px-2.5 py-1 text-[11px] font-bold text-ink"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    {/* Mini live visual of what happens to a lead */}
                    <div className="rounded-xl border border-border/80 bg-surface-2/80 p-3 text-[11px]">
                      <div className="flex items-center gap-2 font-semibold text-ink">
                        <span className="grid size-4 place-items-center rounded-full bg-primary/10 text-primary">
                          <Zap className="size-2.5" />
                        </span>
                        <span>Instant Auto-Followup In Action</span>
                      </div>
                      <div className="mt-2 space-y-1.5 font-mono text-[10px] text-muted-foreground">
                        <div className="flex items-center justify-between rounded-md bg-card px-2 py-1">
                          <span>1. Website form submitted</span>
                          <span className="text-signal">0s</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-card px-2 py-1">
                          <span>2. Instant 2-way text sent</span>
                          <span className="text-signal">4s</span>
                        </div>
                        <div className="flex items-center justify-between rounded-md bg-card px-2 py-1">
                          <span>3. Lead moved to Quoted stage</span>
                          <span className="text-primary font-bold">$1,200</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid & Details */}
      <div id="included" className="mx-auto max-w-4xl px-5 pt-12 pb-20 sm:px-8">
        <section aria-labelledby="toolkit-heading">
          <div className="text-center">
            <span className="mono-label rounded-full border border-border bg-card px-3 py-1 text-[9px] text-muted-foreground">
              Complete Growth Stack
            </span>
            <h2
              id="toolkit-heading"
              className="display-tight mt-3 text-[clamp(1.6rem,3.5vw,2.3rem)] text-balance text-ink"
            >
              What you get access to.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-[14px] leading-relaxed text-muted-foreground">
              Every piece runs off the same customer record, so a review request knows what they
              booked and a reminder knows what they paid.
            </p>
          </div>

          <ToolkitBento />
        </section>

        {/* Replaces list */}
        <section className="mt-10 rounded-2xl border border-border bg-surface-2 p-5 sm:p-6">
          <p className="mono-label text-[9.5px] text-muted-foreground">One subscription replaces</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {REPLACES.map((item) => (
              <span
                key={item}
                className="rounded-full border border-border bg-card px-2.5 py-1 text-[11.5px] font-medium text-ink/80"
              >
                {item}
              </span>
            ))}
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">
            Most local businesses run these as five or six subscriptions that never talk to each
            other. Here they share one contact record, one inbox and one bill.
          </p>
        </section>

        {/* Final Plan Purchase Card */}
        <div className="mx-auto mt-10 max-w-3xl rounded-[26px] border-2 border-primary/35 bg-card p-7 soft-card-lg sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="mono-label text-[9px] text-muted-foreground">Growth Plan</span>
              <p className="mt-2 font-display text-[42px] font-extrabold leading-none tracking-tighter text-ink">
                $97
                <span className="text-[15px] font-semibold tracking-normal text-muted-foreground">
                  /month
                </span>
              </p>
              <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                All-in flat pricing · Ready in 24 hours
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

          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 rounded-xl border border-border bg-surface-2 px-3.5 py-3 text-[11.5px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-ink font-medium">
              <Users className="size-3.5 text-primary" /> NC-based support team
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink font-medium">
              <ShieldCheck className="size-3.5 text-signal" /> Keep your $50/mo website benefits
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink font-medium">
              <CreditCard className="size-3.5 text-primary" /> Cancel anytime
            </span>
          </div>

          <PrimaryCta
            main="Add the Growth Layer Now"
            sub="$97/mo · CRM, email, SMS, automations & pipelines"
            onClick={handleUpgrade}
            size="lg"
            className="mt-6 w-full justify-between"
          />

          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
            Activated within 24 hours. Your site and pages stay on the Unlimited Plan either way.
          </p>
        </div>

        <Link
          to="/"
          className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 text-[13px] font-medium text-ink transition-colors hover:bg-secondary"
        >
          Start with the free website build instead
          <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </div>
  );
}
