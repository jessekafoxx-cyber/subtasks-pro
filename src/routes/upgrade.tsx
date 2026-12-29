import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CalendarDays,
  Check,
  CreditCard,
  Inbox,
  Mail,
  MessageSquare,
  Star,
} from "lucide-react";

import { Logo } from "@/components/site/logo";
import { Eyebrow, PrimaryCta } from "@/components/site/ui-bits";
import { PLANS, selectPlan } from "@/lib/plans";

const TITLE = "Local AI toolkit — Free Local Websites";
const DESCRIPTION =
  "Add the local AI toolkit for $97/mo: AI agents for reviews and follow-up, CRM, email, SMS, calendar, payments and automations — one platform instead of six subscriptions.";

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

const TOOLKIT = [
  {
    icon: Star,
    label: "Reputation AI agent",
    body: "Asks every customer for a review after the job, replies in your voice, and flags anything under four stars before it goes public.",
  },
  {
    icon: Bot,
    label: "AI agents that answer",
    body: "Trained on your services, prices and hours. They answer questions, qualify the lead and book the appointment while you're on a job.",
  },
  {
    icon: Mail,
    label: "Email marketing",
    body: "Campaigns, newsletters and follow-up sequences for past customers, seasonal offers and the people who nearly booked.",
  },
  {
    icon: MessageSquare,
    label: "SMS, reminders and automations",
    body: "Text reminders that cut no-shows, review requests, rebooking nudges and missed-call text-back — all on triggers you set once.",
  },
  {
    icon: Inbox,
    label: "CRM pipeline and unified inbox",
    body: "Every form, call, text and booking lands in one thread with the customer's history attached, so nothing gets lost in your phone.",
  },
  {
    icon: CalendarDays,
    label: "Calendar, payments and invoices",
    body: "Real availability, deposits at booking, online payment links and invoices that mark themselves paid.",
  },
];

const INCLUDED = [
  "AI agents for reviews, follow-up and after-hours replies",
  "CRM with every lead, call and booking in one place",
  "Email marketing and SMS campaigns from the same inbox",
  "Calendar with reminders, deposits and no-show recovery",
  "Payments, invoices and payment links on your own site",
  "Automations across all of it, set up with you on a call",
];

const REPLACES = [
  "review software",
  "email platform",
  "SMS app",
  "CRM",
  "scheduler",
  "invoicing tool",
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
            <span className="mono-label text-[9px] text-muted-foreground">Growth add-on</span>
          </div>
          <h1 className="display-tight mt-8 max-w-2xl text-[clamp(2rem,5vw,3.1rem)] text-balance text-ink">
            Your site brings them in.{" "}
            <span className="serif-accent text-primary">This brings them back.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
            The growth layer adds a full set of local AI tools on top of your Unlimited Plan: agents
            that protect your reputation and answer customers, plus CRM, email, SMS, calendar and
            payments in one login. It's the kind of stack you'd normally buy as a premium plan on a
            separate platform — except it already knows your website and your customers.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <Eyebrow>AI agents · CRM · Email · SMS · Payments</Eyebrow>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
              <Check className="size-3 text-signal" strokeWidth={3} />
              <span className="mono-label text-[10px] text-ink/70">
                No setup fee · Cancel anytime
              </span>
            </span>
          </div>
          <UpgradeCta />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        <section aria-labelledby="toolkit-heading">
          <h2
            id="toolkit-heading"
            className="display-tight text-[clamp(1.5rem,3vw,2rem)] text-balance text-ink"
          >
            Six tools you stop paying for separately.
          </h2>
          <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-muted-foreground">
            Every piece runs off the same customer record, so a review request knows what they
            booked and a reminder knows what they paid.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {TOOLKIT.map((tool) => (
              <li
                key={tool.label}
                className="rounded-2xl border border-border bg-card p-5 soft-card transition-colors hover:bg-surface-2"
              >
                <span className="grid size-8 place-items-center rounded-xl border border-border bg-surface-2 text-primary">
                  <tool.icon className="size-4" strokeWidth={2} aria-hidden />
                </span>
                <p className="mt-3 text-[13.5px] font-semibold text-ink">{tool.label}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {tool.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-border bg-surface-2 p-5 sm:p-6">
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

        <div className="mt-8 rounded-[26px] border-2 border-primary/35 bg-card p-7 soft-card-lg sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="mono-label text-[9px] text-muted-foreground">Growth plan</span>
              <p className="mt-2 font-display text-[42px] font-extrabold leading-none tracking-tighter text-ink">
                $97
                <span className="text-[15px] font-semibold tracking-normal text-muted-foreground">
                  /month
                </span>
              </p>
              <p className="mt-1.5 text-[11.5px] text-muted-foreground">
                On top of your Unlimited Plan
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
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-surface-2 px-3.5 py-3 text-[12px] leading-relaxed text-muted-foreground">
            <CreditCard className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
            AI usage inside the agents is billed at cost plus a small markup, so you only pay for
            the conversations you actually have.
          </p>
          <UpgradeCta full />
          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
            Cancel anytime. Your site and pages stay on the Unlimited Plan either way.
          </p>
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
