import type { ReactNode } from "react";
import {
  ArrowRight,
  Bot,
  Check,
  CreditCard,
  GitBranch,
  Inbox,
  Mail,
  MessageSquare,
  Phone,
  Star,
  Zap,
} from "lucide-react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

/* ---------------- shell ---------------- */

function BentoCard({
  index,
  icon: Icon,
  kicker,
  label,
  body,
  className,
  children,
}: {
  index: number;
  icon: typeof Star;
  kicker: string;
  label: string;
  body: string;
  className?: string;
  children: ReactNode;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      className={cn("transition-all duration-700 ease-out", className)}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(16px)",
        transitionDelay: `${index * 90}ms`,
      }}
    >
      <article className="group flex h-full flex-col rounded-[22px] border border-border taffy-card taffy-card-hover p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="grid size-7 shrink-0 place-items-center rounded-[9px] border border-border bg-surface-2 text-primary">
            <Icon className="size-3.5" strokeWidth={2.2} aria-hidden />
          </span>
          <span className="mono-label text-[8.5px] text-muted-foreground">{kicker}</span>
        </div>
        <p className="mt-3 text-[13.5px] font-semibold leading-snug text-ink">{label}</p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">{body}</p>
        <div className="mt-4 flex flex-1 flex-col justify-center rounded-2xl border border-border/70 taffy-panel p-2.5 sm:p-3">
          {children}
        </div>
      </article>
    </div>
  );
}

function Chip({
  children,
  tone = "neutral",
  icon: Icon,
}: {
  children: ReactNode;
  tone?: "neutral" | "signal" | "primary";
  icon?: typeof Check;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[8px] font-bold",
        tone === "signal" && "bg-signal-soft text-signal",
        tone === "primary" && "bg-primary text-primary-foreground",
        tone === "neutral" && "border border-border bg-card text-muted-foreground",
      )}
    >
      {Icon ? <Icon className="size-2" strokeWidth={3} aria-hidden /> : null}
      {children}
    </span>
  );
}

/* ---------------- illustrations ---------------- */

function PipelinesArt() {
  const columns = [
    { name: "New", cards: [{ value: "$0", won: false }], count: 3 },
    { name: "Quoted", cards: [{ value: "$1.2k", won: false }], count: 2 },
    { name: "Won", cards: [{ value: "$840", won: true }], count: 1 },
  ];

  return (
    <div className="grid grid-cols-3 gap-1.5">
      {columns.map((column) => (
        <div key={column.name} className="rounded-lg border border-border/70 bg-card/70 p-1.5">
          <div className="flex items-center justify-between gap-1">
            <span className="mono-label text-[6.5px] text-muted-foreground">{column.name}</span>
            <span className="text-[7.5px] font-bold text-ink">{column.count}</span>
          </div>
          <div className="mt-1 space-y-1">
            {column.cards.map((card, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-[5px] border px-1 py-1",
                  card.won ? "border-signal/30 bg-signal-soft/70" : "border-border bg-card",
                )}
              >
                <span className="block h-1 w-4/5 rounded-full bg-border" />
                <span className="mt-0.5 block h-1 w-1/2 rounded-full bg-border/70" />
                <span
                  className={cn(
                    "mt-1 block text-[6.5px] font-bold",
                    card.won ? "text-signal" : "text-muted-foreground",
                  )}
                >
                  {card.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function AutomationsArt() {
  const steps = [
    { label: "Trigger", value: "New form lead", tone: "primary" as const },
    { label: "Wait", value: "5 minutes", tone: "neutral" as const },
    { label: "Send", value: "Text + email", tone: "neutral" as const },
    { label: "If no reply", value: "Task for you", tone: "signal" as const },
  ];

  return (
    <div className="space-y-1">
      {steps.map((step, i) => (
        <div key={step.label}>
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-2 py-1.5">
            <span
              className={cn(
                "grid size-4 shrink-0 place-items-center rounded-[5px]",
                step.tone === "primary" && "bg-primary/10 text-primary",
                step.tone === "signal" && "bg-signal-soft text-signal",
                step.tone === "neutral" && "bg-muted text-muted-foreground",
              )}
            >
              <Zap className="size-2" strokeWidth={2.8} aria-hidden />
            </span>
            <span className="mono-label shrink-0 text-[6.5px] text-muted-foreground">
              {step.label}
            </span>
            <span className="min-w-0 flex-1 truncate text-right text-[9px] font-medium text-ink">
              {step.value}
            </span>
          </div>
          {i < steps.length - 1 ? (
            <span className="mx-auto block h-1.5 w-px bg-border" aria-hidden />
          ) : null}
        </div>
      ))}
    </div>
  );
}

function EmailArt() {
  const rows = [
    { subject: "Spring tune-up special", rate: "48%" },
    { subject: "We saved your spot", rate: "31%" },
    { subject: "Three jobs you didn't quote", rate: "22%" },
  ];

  return (
    <div className="space-y-1.5">
      {rows.map((row) => (
        <div
          key={row.subject}
          className="flex items-center gap-2 rounded-lg border border-border bg-card px-2 py-1.5"
        >
          <span className="grid size-4 shrink-0 place-items-center rounded-[5px] bg-primary/10 text-primary">
            <Mail className="size-2" strokeWidth={2.6} aria-hidden />
          </span>
          <span className="min-w-0 flex-1 truncate text-[9px] text-ink">{row.subject}</span>
          <span className="mono-label text-[7.5px] text-muted-foreground">{row.rate}</span>
        </div>
      ))}
    </div>
  );
}

function SmsArt() {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-1.5">
        <Chip icon={Phone}>Missed call</Chip>
        <ArrowRight className="size-2.5 text-muted-foreground" aria-hidden />
        <Chip tone="primary">Text back sent</Chip>
      </div>
      <p className="rounded-2xl rounded-bl-md border border-border bg-card px-2.5 py-1.5 text-[9.5px] leading-snug text-ink">
        Sorry we missed you. Want us to call back in 10 minutes?
      </p>
      <div className="flex flex-wrap items-center gap-1.5">
        <Chip tone="signal">Reminder · 24h before</Chip>
        <Chip>Review ask</Chip>
      </div>
    </div>
  );
}

function ReviewsArt() {
  return (
    <div className="space-y-2">
      <div className="rounded-xl border border-border bg-card px-2.5 py-2 shadow-2xs">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-2.5 fill-signal text-signal" aria-hidden />
            ))}
          </span>
          <Chip tone="signal">Replied by AI</Chip>
        </div>
        <p className="mt-1 text-[9.5px] leading-snug text-ink">
          “Fitted the same day and turned up when they said.”
        </p>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-2.5 py-2 shadow-2xs">
        <span className="font-display text-[16px] font-extrabold leading-none text-ink">4.9</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
          <span className="block h-full w-[92%] rounded-full bg-signal" />
        </span>
        <span className="mono-label text-[7.5px] text-muted-foreground">38 new</span>
      </div>
    </div>
  );
}

function AgentsArt() {
  return (
    <div className="grid gap-2 sm:grid-cols-[1.15fr_0.85fr] sm:items-center">
      <div className="space-y-1.5">
        <p className="max-w-[86%] rounded-2xl rounded-bl-md border border-border bg-card px-2.5 py-1.5 text-[9.5px] leading-snug text-ink">
          Do you cover emergency callouts tonight?
        </p>
        <p className="ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-primary px-2.5 py-1.5 text-[9.5px] leading-snug text-primary-foreground">
          Yes. I can get someone to you at 7pm. Shall I book it?
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <Chip tone="signal" icon={Check}>
          Booked · 7:00pm
        </Chip>
        <Chip>Answered in 4s</Chip>
        <Chip>Lead added to pipeline</Chip>
      </div>
    </div>
  );
}

/* ---------------- section grid ---------------- */

export function ToolkitBento() {
  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      <BentoCard
        index={0}
        className="sm:col-span-1 lg:col-span-3"
        icon={Inbox}
        kicker="CRM"
        label="CRM and pipelines"
        body="Every form, call, text and booking lands on one customer record, then moves through a pipeline you can actually read: new, quoted, won."
      >
        <PipelinesArt />
      </BentoCard>

      <BentoCard
        index={1}
        className="sm:col-span-1 lg:col-span-3"
        icon={Zap}
        kicker="Automations"
        label="Automations that run themselves"
        body="Set a trigger once and it follows up for you: instant reply, reminder before the appointment, review ask after the job, rebooking nudge a month later."
      >
        <AutomationsArt />
      </BentoCard>

      <BentoCard
        index={2}
        className="sm:col-span-1 lg:col-span-2"
        icon={Mail}
        kicker="Email"
        label="Email marketing"
        body="Campaigns, newsletters and follow-up sequences for past customers, seasonal offers and the people who nearly booked."
      >
        <EmailArt />
      </BentoCard>

      <BentoCard
        index={3}
        className="sm:col-span-1 lg:col-span-2"
        icon={MessageSquare}
        kicker="SMS"
        label="SMS and reminders"
        body="Text reminders that cut no-shows, review requests, rebooking nudges and missed-call text-back, all on triggers you set once."
      >
        <SmsArt />
      </BentoCard>

      <BentoCard
        index={4}
        className="sm:col-span-2 lg:col-span-2"
        icon={Star}
        kicker="Reputation"
        label="Reputation AI agent"
        body="Asks every customer for a review after the job, replies in your voice, and flags anything under four stars before it goes public."
      >
        <ReviewsArt />
      </BentoCard>

      <BentoCard
        index={5}
        className="sm:col-span-2 lg:col-span-6"
        icon={Bot}
        kicker="AI agents"
        label="AI agents that answer, qualify and book"
        body="Trained on your services, prices and hours. They reply to the first message in seconds, answer the usual questions, and drop a booked appointment straight into your pipeline while you're on a job."
      >
        <AgentsArt />
      </BentoCard>
    </div>
  );
}
