import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Loader2, Upload } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { Eyebrow } from "@/components/site/ui-bits";
import {
  GOALS,
  INDUSTRIES,
  STYLES,
  readClaimDraft,
  submitFreeBuildRequest,
  type FreeBuildPayload,
} from "@/lib/lead-capture";
import { cn } from "@/lib/utils";

const TITLE = "Onboarding — Free Local Websites";
const DESCRIPTION =
  "Two minutes of questions and we start building your free local website. Live preview in 48–72 hours.";

export const Route = createFileRoute("/onboarding")({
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
  component: OnboardingPage,
});

const EMPTY: FreeBuildPayload = {
  name: "",
  email: "",
  phone: "",
  business: "",
  industry: INDUSTRIES[0] ?? "Other",
  sells: "",
  goal: "leads",
  style: STYLES[0] ?? "Clean & minimal",
  logoFile: null,
};

const inputClass =
  "w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10";

const NEXT = [
  { step: "01", title: "We start the build", body: "A senior designer picks up your brief today." },
  {
    step: "02",
    title: "Live preview in 48–72 hours",
    body: "You get a real site on a real domain, plus a walkthrough video.",
  },
  {
    step: "03",
    title: "You approve, we launch",
    body: "Say yes and we connect your domain. You pay $0 for the build.",
  },
];

function Field({
  label,
  hint,
  children,
  error,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  error?: string | undefined;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] font-medium text-ink">{label}</span>
        {hint ? <span className="text-[11px] text-muted-foreground">{hint}</span> : null}
      </span>
      <span className="mt-1.5 block">{children}</span>
      {error ? <span className="mt-1 block text-[11px] text-alert">{error}</span> : null}
    </label>
  );
}

function OnboardingPage() {
  const [values, setValues] = useState<FreeBuildPayload>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  // Someone arriving straight from the claim step already sent a brief, so they
  // land on the confirmation and can open the form only if they want to add more.
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {
    const draft = readClaimDraft();
    if (!draft) return;
    setValues((prev) => ({
      ...prev,
      name: draft.name || prev.name,
      email: draft.email || prev.email,
      phone: draft.phone || prev.phone,
      business: draft.business || prev.business,
    }));
    if (draft.name || draft.email) setShowForm(false);
  }, []);

  const set = <K extends keyof FreeBuildPayload>(key: K, next: FreeBuildPayload[K]) => {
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
    if (!values.business.trim()) nextErrors["business"] = "What's the business called?";
    if (!values.sells.trim()) nextErrors["sells"] = "One line on what you sell is enough.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");
    try {
      await submitFreeBuildRequest(values, {
        id: "free-build-onboarding",
        name: "Free Build Onboarding",
        tags: ["free-build-request", "onboarding"],
      });
      setStatus("done");
    } catch {
      setStatus("idle");
      setErrors({ form: "Something went wrong. Please try again." });
    }
  }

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
            <span className="mono-label text-[9px] text-muted-foreground">Step 2 of 2</span>
          </div>
          <h1 className="display-tight mt-8 max-w-xl text-[clamp(2rem,5vw,3rem)] text-balance text-ink">
            Your onboarding, <span className="serif-accent text-primary">in two minutes.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
            This is the brief our designer builds from. Nothing here is a commitment, and you can
            change any of it once you see the live preview.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <Eyebrow>Free build · $0 upfront</Eyebrow>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
              <Check className="size-3 text-signal" strokeWidth={3} />
              <span className="mono-label text-[10px] text-ink/70">Live in 48–72 hours</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        {status === "done" || !showForm ? (
          <div className="rounded-[26px] border-2 border-signal/35 bg-card p-7 soft-card-lg sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3 py-1">
              <Check className="size-3 text-signal" strokeWidth={3} />
              <span className="mono-label text-[9.5px] text-signal">Brief received</span>
            </span>
            <h2 className="display-tight mt-4 text-[clamp(1.6rem,3.4vw,2.2rem)] text-ink">
              You&rsquo;re in the build queue.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              Thanks {values.name.split(" ")[0] || "there"} — your brief is with the designer who
              will build {values.business || "your site"}. Expect a live preview and a walkthrough
              video within 48–72 hours.
            </p>
            <ol className="mt-6 space-y-3 border-t border-border pt-5">
              {NEXT.map((item) => (
                <li key={item.step} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-border bg-card font-mono text-[9px] font-semibold text-ink">
                    {item.step}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12.5px] font-semibold text-ink">{item.title}</span>
                    <span className="mt-0.5 block text-[11.5px] leading-snug text-muted-foreground">
                      {item.body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setShowForm(true);
              }}
              className="mt-6 flex w-full cursor-pointer items-center justify-between rounded-2xl border border-border bg-surface-2 px-5 py-4 text-[13px] font-medium text-ink transition-colors hover:bg-secondary"
            >
              Add more detail to my brief
              <ArrowRight className="size-3.5" />
            </button>
            <Link
              to="/"
              className="mt-3 flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 text-[13px] font-medium text-ink transition-colors hover:bg-secondary"
            >
              Back to the site
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-[26px] border border-border bg-card p-6 soft-card-lg sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name" error={errors["name"]}>
                <input
                  className={inputClass}
                  value={values.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Alex Rivera"
                  autoComplete="name"
                />
              </Field>
              <Field label="Email" error={errors["email"]}>
                <input
                  className={inputClass}
                  value={values.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="alex@studio.com"
                  autoComplete="email"
                  inputMode="email"
                />
              </Field>
              <Field label="Phone" error={errors["phone"]}>
                <input
                  className={inputClass}
                  value={values.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="(415) 555-0132"
                  autoComplete="tel"
                  inputMode="tel"
                />
              </Field>
              <Field label="Business name" error={errors["business"]}>
                <input
                  className={inputClass}
                  value={values.business}
                  onChange={(e) => set("business", e.target.value)}
                  placeholder="Rivera Coaching"
                  autoComplete="organization"
                />
              </Field>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Industry">
                <select
                  className={cn(inputClass, "cursor-pointer appearance-none")}
                  value={values.industry}
                  onChange={(e) => set("industry", e.target.value)}
                >
                  {INDUSTRIES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Style preference">
                <select
                  className={cn(inputClass, "cursor-pointer appearance-none")}
                  value={values.style}
                  onChange={(e) => set("style", e.target.value)}
                >
                  {STYLES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-4">
              <Field
                label="What do you sell?"
                hint="One sentence is plenty"
                error={errors["sells"]}
              >
                <textarea
                  className={cn(inputClass, "min-h-[76px] resize-y")}
                  value={values.sells}
                  onChange={(e) => set("sells", e.target.value)}
                  placeholder="1:1 coaching for founders scaling past $1M ARR."
                />
              </Field>
            </div>

            <div className="mt-4">
              <span className="text-[13px] font-medium text-ink">Main goal</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {GOALS.map((goal) => {
                  const active = values.goal === goal.value;
                  return (
                    <button
                      key={goal.value}
                      type="button"
                      onClick={() => set("goal", goal.value)}
                      className={cn(
                        "cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all",
                        active
                          ? "border-primary/40 bg-primary/8 ring-4 ring-primary/10"
                          : "border-border bg-surface-2 hover:border-border/80 hover:bg-card",
                      )}
                    >
                      <span className="block text-[13px] font-semibold text-ink">{goal.label}</span>
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">
                        {goal.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4">
              <Field label="Logo" hint="Optional · PNG, JPG or PDF">
                <span className="flex items-center gap-2 rounded-xl border border-dashed border-border bg-surface-2 px-3.5 py-2.5">
                  <Upload className="size-4 shrink-0 text-muted-foreground" />
                  <span className="truncate text-[13px] text-muted-foreground">
                    {values.logoFile?.name ?? "Attach a file, or skip and we'll design one"}
                  </span>
                  <span className="ml-auto shrink-0 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-ink">
                    Browse
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/gif,application/pdf"
                    className="sr-only"
                    onChange={(e) => set("logoFile", e.target.files?.[0] ?? null)}
                  />
                </span>
              </Field>
            </div>

            {errors["form"] ? (
              <p className="mt-4 rounded-xl border border-alert/30 bg-alert-soft px-3 py-2 text-[12px] text-alert">
                {errors["form"]}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground cta-glow transition-all hover:cta-glow-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Sending your brief…
                </>
              ) : (
                "Send my brief"
              )}
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
              No card, no invoice. You only pay if you love the site.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
