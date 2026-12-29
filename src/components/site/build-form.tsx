import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { Check, Loader2, Upload } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";

export type FreeBuildPayload = {
  name: string;
  email: string;
  phone: string;
  business: string;
  industry: string;
  sells: string;
  goal: "leads" | "bookings" | "sales";
  style: string;
  logoFile: File | null;
};

type BuildFormContextValue = {
  open: () => void;
};

const BuildFormContext = createContext<BuildFormContextValue>({ open: () => {} });

export function useBuildForm() {
  return useContext(BuildFormContext);
}

const INDUSTRIES = [
  "Coaching",
  "Home services",
  "Health & wellness",
  "Beauty",
  "Real estate",
  "Professional services",
  "E-commerce",
  "Other",
];

const STYLES = ["Clean & minimal", "Bold & modern", "Warm & editorial", "Premium & dark"];

const GOALS: { value: FreeBuildPayload["goal"]; label: string; hint: string }[] = [
  { value: "leads", label: "Leads", hint: "Get enquiries" },
  { value: "bookings", label: "Bookings", hint: "Fill the calendar" },
  { value: "sales", label: "Sales", hint: "Sell an offer" },
];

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

function Field({
  label,
  hint,
  children,
  error,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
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

const inputClass =
  "w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10";

export function BuildFormProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [values, setValues] = useState<FreeBuildPayload>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const open = useCallback(() => {
    setStatus("idle");
    setIsOpen(true);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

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
      await submitFreeBuildRequest(values);
      setStatus("done");
    } catch {
      setStatus("idle");
      setErrors({ form: "Something went wrong. Please try again." });
    }
  }

  return (
    <BuildFormContext.Provider value={value}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[92vh] w-[calc(100vw-2rem)] max-w-xl overflow-y-auto rounded-3xl border-border bg-card p-0">
          <div className="border-b border-border px-6 py-5">
            <div className="mb-3 flex items-center justify-between">
              <Logo size="sm" />
              <span className="mono-label text-[9.5px] text-primary">Free build request</span>
            </div>
            <DialogHeader className="space-y-1 text-left">
              <DialogTitle className="display-tight text-2xl text-ink">
                {status === "done" ? "Request received." : "Claim your free build."}
              </DialogTitle>
              <DialogDescription className="text-[13px] leading-relaxed text-muted-foreground">
                {status === "done"
                  ? "We'll review your brief and reply within one business day with next steps and a build slot."
                  : "Two minutes now, a custom site in 48–72 hours. No payment details, ever."}
              </DialogDescription>
            </DialogHeader>
          </div>

          {status === "done" ? (
            <div className="px-6 py-8">
              <div className="flex items-center gap-3 rounded-2xl border border-signal/30 bg-signal-soft px-4 py-3.5">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-signal text-primary-foreground">
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <p className="text-[13px] leading-snug text-ink">
                  Thanks {values.name.split(" ")[0] || "there"} — your brief is with our build team.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mt-5 w-full cursor-pointer rounded-full bg-ink py-3 text-sm font-semibold text-ink-foreground transition-opacity hover:opacity-90"
              >
                Back to the site
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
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

              <div className="grid gap-4 sm:grid-cols-2">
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

              <div>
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
                        <span className="block text-[13px] font-semibold text-ink">
                          {goal.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-muted-foreground">
                          {goal.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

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

              {errors["form"] ? (
                <p className="rounded-xl border border-alert/30 bg-alert-soft px-3 py-2 text-[12px] text-alert">
                  {errors["form"]}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-1 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground cta-glow transition-all hover:cta-glow-hover disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" /> Sending your brief…
                  </>
                ) : (
                  "Claim my free build"
                )}
              </button>
              <p className="pb-1 text-center text-[11px] leading-relaxed text-muted-foreground">
                No card, no invoice. You only pay if you love the site.
              </p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </BuildFormContext.Provider>
  );
}

/* ---------------- CRM lead capture ---------------- */

const TRACKING_ENDPOINT = "https://backend.leadconnectorhq.com/external-tracking/events";
const TRACKING_ID = "tk_493de58bb3554d41974364c796d2d66c";
const LOCATION_ID = "eB71LEePpSCx92AwPucK";
const PROJECT_ID = "1797476885073986380";
const FORM_ID = "free-build-request";
const FORM_NAME = "Free Build Request";

type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };
type TrackingFileField = { file?: File | undefined; label: string };
type TrackingImageDataField = { dataUrl?: string; label: string };

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: {
    customFields?: Record<RegisteredCustomFieldId, TrackingCustomField>;
    fileFields?: Record<RegisteredCustomFieldId, TrackingFileField>;
    imageDataFields?: Record<RegisteredCustomFieldId, TrackingImageDataField>;
  } = {},
) => {
  const { customFields = {}, fileFields = {}, imageDataFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(imageDataFields)) {
    const dataUrl = field.dataUrl;
    if (!dataUrl) continue;
    if (!dataUrl.startsWith("data:image/")) {
      throw new Error("Image data field must be a data:image/* base64 string");
    }
    eventPayload.formData[key] = dataUrl;
    eventPayload.formLabels[key] = field.label;
  }

  for (const [key, field] of Object.entries(fileFields)) {
    const file = field.file;
    if (!file) continue;
    if (file.size > 50 * 1024 * 1024) {
      throw new Error("File must be 50 MB or smaller");
    }
    eventPayload.formData[key] = {
      filename: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
    };
    eventPayload.formLabels[key] = field.label;
    body.append(key, file, file.name);
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  return fetch(TRACKING_ENDPOINT, {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
  });
};

// Reuse the published site's analytics session (set by /__vibe/analytics.js) so the
// submission joins the visit's page views; fall back to a fresh id when it is absent
// or unreadable (document.cookie throws in a sandboxed iframe).
const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

async function submitFreeBuildRequest(payload: FreeBuildPayload) {
  const [firstName, ...rest] = payload.name.trim().split(/\s+/);
  const goalLabel = GOALS.find((goal) => goal.value === payload.goal)?.label ?? payload.goal;

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: FORM_ID,
    formData: {
      first_name: firstName ?? "",
      last_name: rest.join(" "),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      organization: payload.business.trim(),
    },
    formLabels: {
      first_name: "First name",
      last_name: "Last name",
      email: "Email",
      phone: "Phone",
      organization: "Business name",
    },
    url: window.location.href,
    title: document.title,
    path: window.location.pathname,
    userAgent: navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: FORM_NAME,
      tags: ["free-build-request"],
    },
  };

  const response = await postTrackingEvent(trackingPayload, {
    customFields: {
      QYThLONCGrmZ4cMoZy3d: { value: payload.industry, label: "Industry" },
      QxsCoSNnVLnLoCjzYU1a: { value: payload.sells.trim(), label: "What do you sell" },
      gKwis49CU3bsp38gGVaN: { value: goalLabel, label: "Main goal" },
      HzASPtptWt5jdAYiVdOC: { value: payload.style, label: "Style preference" },
    },
    fileFields: {
      y7ZBEDqGn369yV71r8G4: { file: payload.logoFile ?? undefined, label: "Logo" },
    },
  });

  if (!response.ok) throw new Error("Tracking request failed");
  return { ok: true };
}
