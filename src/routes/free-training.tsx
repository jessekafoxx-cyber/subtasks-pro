import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Clock, Loader2, PlayCircle, Sparkles } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { DarkCta, Eyebrow, Reveal } from "@/components/site/ui-bits";
import { submitTrainingRegistration } from "@/lib/lead-capture";
import { cn } from "@/lib/utils";

const TITLE = "Free training — build your local website with AI";
const DESCRIPTION =
  "A free live training: we build a real local website with AI from a single sentence, then walk through the offer — free build, usage-based credits, and $49/mo for unlimited websites.";

export const Route = createFileRoute("/free-training")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FreeTrainingPage,
});

const AGENDA = [
  {
    step: "01",
    title: "The one-sentence brief",
    body: "What to type so the AI gets your services, your area and your prices right the first time.",
  },
  {
    step: "02",
    title: "A full site, section by section",
    body: "Home, services, proof, booking and contact built in front of you, on a real domain.",
  },
  {
    step: "03",
    title: "Branding without a designer",
    body: "Colour, type and photos set so it reads like your business, not like a template.",
  },
  {
    step: "04",
    title: "Getting found in your town",
    body: "Service and town pages, Google schema and the speed work that keeps you in the map pack.",
  },
  {
    step: "05",
    title: "Your first edits, live",
    body: "Change copy, add a page for a new offer, and publish it while you watch.",
  },
];

const OFFER = [
  {
    label: "Part 1",
    name: "Your website build",
    price: "$0",
    unit: "free",
    body: "We design and build your first custom local site at no cost. Live in 48–72 hours, no card, no invoice.",
    points: ["Built for you, not by you", "Live on your domain", "Yours to keep"],
    tone: "light" as const,
  },
  {
    label: "Part 2",
    name: "AI page building",
    price: "Pay as you go",
    unit: "usage credits",
    body: "Every page the AI builds after that runs on credits at cost plus a small markup. You top up when you need it.",
    points: ["No per-page fees", "No seat licences", "Only pay for what you use"],
    tone: "light" as const,
  },
  {
    label: "Part 3",
    name: "Unlimited websites",
    price: "$49",
    unit: "per month",
    body: "Unlimited pages, funnels and sites, plus monthly credits included. One price for everything your business launches.",
    points: ["Monthly credits included", "Unlimited edits", "Cancel anytime"],
    tone: "featured" as const,
  },
];

const FOR_YOU = [
  "Your current site is out of date, or you never had one built properly",
  "You run seasonal offers and need a new page without waiting on anyone",
  "You want a page for every service and every town you cover",
  "You'd rather describe a page than learn a website builder",
  "You've been quoted $3,000+ for a five page brochure site",
];

const inputClass =
  "w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10";

function FreeTrainingPage() {
  const [values, setValues] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const set = (key: keyof typeof values, next: string) => {
    setValues((prev) => ({ ...prev, [key]: next }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!values.name.trim()) nextErrors["name"] = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      nextErrors["email"] = "Add a valid email.";
    if (values.phone.replace(/\D/g, "").length < 7)
      nextErrors["phone"] = "Add a reachable phone number.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      await submitTrainingRegistration(values);
      setStatus("done");
    } catch {
      setStatus("idle");
      setErrors({ form: "Something went wrong. Please try again." });
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-wash">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link to="/" aria-label="Free Local Websites home">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="#offer"
              className="hidden rounded-full border border-border bg-card px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-secondary sm:inline-flex"
            >
              The offer
            </a>
            <a
              href="#register"
              className="rounded-full bg-ink px-4 py-2 text-[12.5px] font-semibold text-ink-foreground transition-opacity hover:opacity-90"
            >
              Save my seat
            </a>
          </div>
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
          <div>
            <Eyebrow>Free training · Live and on demand</Eyebrow>
            <h1 className="display-tight mt-5 text-[clamp(2.1rem,4.6vw,3.4rem)] text-balance text-ink">
              Build your business a real website,{" "}
              <span className="serif-accent text-primary">live with AI.</span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
              A one-hour session where we build a complete local website from a single sentence,
              start to published, while you watch. Then we walk through the offer in plain English:
              your first site built free, AI pages billed on usage, and $49/mo for unlimited
              websites with credits included.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
                <Clock className="size-3.5 text-primary" aria-hidden />
                <span className="mono-label text-[10px] text-ink/70">60 minutes</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
                <Check className="size-3.5 text-signal" strokeWidth={3} />
                <span className="mono-label text-[10px] text-ink/70">$0 to attend</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
                <PlayCircle className="size-3.5 text-primary" aria-hidden />
                <span className="mono-label text-[10px] text-ink/70">Replay included</span>
              </span>
            </div>

            <dl className="mt-9 grid gap-3 border-t border-border/80 pt-6 sm:grid-cols-3">
              {[
                ["Who runs it", "Our build team"],
                ["What you need", "A laptop, nothing else"],
                ["Experience", "None required"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="mono-label text-[9px] text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-[13px] font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* registration card */}
          <div id="register" className="scroll-mt-8 rounded-[26px] bg-card p-6 soft-card-lg sm:p-7">
            {status === "done" ? (
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3 py-1">
                  <Check className="size-3 text-signal" strokeWidth={3} />
                  <span className="mono-label text-[9.5px] text-signal">Seat saved</span>
                </span>
                <h2 className="display-tight mt-4 text-[clamp(1.5rem,3vw,1.9rem)] text-ink">
                  You&rsquo;re on the list.
                </h2>
                <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                  Thanks {values.name.split(" ")[0] || "there"} — we&rsquo;ll text and email your
                  session link before the next training. Nothing to prepare. Bring a pen.
                </p>
                <a
                  href="#offer"
                  className="mt-5 flex w-full items-center justify-between rounded-2xl border border-border bg-surface-2 px-5 py-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-secondary"
                >
                  Read the offer while you wait
                  <ArrowRight className="size-3.5" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <p className="mono-label text-[9.5px] text-primary">Save your seat</p>
                <h2 className="display-tight mt-2 text-[clamp(1.35rem,2.6vw,1.7rem)] text-ink">
                  Free to attend.
                </h2>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                  We send the session link and the replay. No card, and you can watch on demand.
                </p>

                <div className="mt-5 space-y-3.5">
                  <label className="block">
                    <span className="text-[12.5px] font-medium text-ink">Your name</span>
                    <input
                      className={cn(inputClass, "mt-1.5")}
                      value={values.name}
                      onChange={(e) => set("name", e.target.value)}
                      placeholder="Alex Rivera"
                      autoComplete="name"
                    />
                    {errors["name"] ? (
                      <span className="mt-1 block text-[11px] text-alert">{errors["name"]}</span>
                    ) : null}
                  </label>
                  <label className="block">
                    <span className="text-[12.5px] font-medium text-ink">Email</span>
                    <input
                      className={cn(inputClass, "mt-1.5")}
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      placeholder="alex@brightwellplumbing.com"
                      autoComplete="email"
                      inputMode="email"
                    />
                    {errors["email"] ? (
                      <span className="mt-1 block text-[11px] text-alert">{errors["email"]}</span>
                    ) : null}
                  </label>
                  <label className="block">
                    <span className="text-[12.5px] font-medium text-ink">Phone</span>
                    <input
                      className={cn(inputClass, "mt-1.5")}
                      value={values.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      placeholder="(910) 555-0132"
                      autoComplete="tel"
                      inputMode="tel"
                    />
                    {errors["phone"] ? (
                      <span className="mt-1 block text-[11px] text-alert">{errors["phone"]}</span>
                    ) : null}
                  </label>
                </div>

                {errors["form"] ? (
                  <p className="mt-4 rounded-xl border border-alert/30 bg-alert-soft px-3 py-2 text-[12px] text-alert">
                    {errors["form"]}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground cta-glow transition-all hover:cta-glow-hover disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Saving your seat…
                    </>
                  ) : (
                    "Save my free seat"
                  )}
                </button>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
                  No card. No sales script on the call.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* agenda */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="max-w-2xl">
          <p className="mono-label text-[9.5px] text-muted-foreground">What happens on the call</p>
          <h2 className="display-tight mt-3 text-[clamp(1.8rem,3.4vw,2.6rem)] text-balance text-ink">
            Five things, in order, in an hour.
          </h2>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {AGENDA.map((item, i) => (
            <Reveal key={item.step} delay={i * 70} className="h-full">
              <div className="h-full rounded-2xl border border-border bg-card p-5 soft-card">
                <span className="mono-label text-[9px] text-primary">{item.step}</span>
                <p className="mt-2.5 text-[14px] font-semibold text-ink">{item.title}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* the offer */}
      <section id="offer" className="band-wash relative scroll-mt-8 overflow-hidden">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="max-w-2xl">
            <Eyebrow>The offer, in three parts</Eyebrow>
            <h2 className="display-tight mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] text-balance text-ink">
              Free to start, cheap to run,{" "}
              <span className="serif-accent text-primary">priced for a local business.</span>
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-foreground">
              No build fee, no agency retainer, no licence per page. You pay for the site once it is
              live, and for the AI work only when you use it.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {OFFER.map((part, i) => {
              const featured = part.tone === "featured";
              return (
                <Reveal key={part.name} delay={i * 80}>
                  <div
                    className={cn(
                      "flex h-full flex-col rounded-[22px] p-6",
                      featured
                        ? "border-2 border-primary/40 price-card-featured"
                        : "border border-border bg-card soft-card",
                    )}
                  >
                    <span className="mono-label text-[9px] text-muted-foreground">
                      {part.label}
                    </span>
                    <p className="mt-3 text-[13px] font-semibold text-ink">{part.name}</p>
                    <p className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-display text-[34px] font-extrabold leading-none tracking-tighter text-ink">
                        {part.price}
                      </span>
                      <span className="text-[12px] font-medium text-muted-foreground">
                        {part.unit}
                      </span>
                    </p>
                    <p className="mt-3 text-[12.5px] leading-relaxed text-muted-foreground">
                      {part.body}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-border/80 pt-4">
                      {part.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-[12.5px] leading-snug text-ink"
                        >
                          <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                            <Check className="size-2.5" strokeWidth={3} />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-5 flex items-start gap-2 text-[12px] leading-relaxed text-muted-foreground">
            <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" aria-hidden />
            AI usage is billed at cost plus a small markup, so the credits you buy go further than a
            fixed AI subscription you may not use.
          </p>
        </div>
      </section>

      {/* who it's for + final cta */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="mono-label text-[9.5px] text-muted-foreground">Who this is for</p>
            <h2 className="display-tight mt-3 text-[clamp(1.7rem,3.2vw,2.4rem)] text-balance text-ink">
              Local owners, not developers.
            </h2>
            <ul className="mt-5 space-y-2.5">
              {FOR_YOU.map((item) => (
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
          </div>

          <div className="rounded-[26px] border border-border bg-card p-6 soft-card-lg sm:p-7">
            <p className="mono-label text-[9.5px] text-primary">Save your seat</p>
            <p className="display-tight mt-2 text-[clamp(1.4rem,2.6vw,1.8rem)] text-ink">
              Free, and the replay is yours.
            </p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
              One hour, one real website, and the whole offer explained with nothing hidden.
            </p>
            <DarkCta href="#register" size="lg" className="mt-5 w-full justify-center">
              Save my free seat
            </DarkCta>
            <Link
              to="/"
              className="mt-3 flex items-center justify-between rounded-2xl border border-border bg-surface-2 px-5 py-3.5 text-[12.5px] font-medium text-ink transition-colors hover:bg-secondary"
            >
              Skip ahead and claim the free build
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-[11.5px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 Free Local Websites®. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/" className="transition-colors hover:text-ink">
              Main site
            </Link>
            <Link to="/terms" className="transition-colors hover:text-ink">
              Terms
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-ink">
              Privacy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
