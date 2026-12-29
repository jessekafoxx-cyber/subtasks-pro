import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CalendarCheck, Check, Loader2 } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { Eyebrow } from "@/components/site/ui-bits";
import {
  fetchCalendarFreeSlots,
  formatSlotDay,
  formatSlotTime,
  submitCalendarBooking,
  WORKSHOP_CALENDAR_ID,
  WORKSHOP_CALENDAR_NAME,
  type FreeSlotsResponse,
} from "@/lib/booking";
import { readClaimDraft } from "@/lib/lead-capture";
import { cn } from "@/lib/utils";

const LOCATION_ID = "eB71LEePpSCx92AwPucK";

const TITLE = "Book your customization workshop — Free Local Websites";
const DESCRIPTION =
  "You're in. Book the call with the designer building your site and we'll customize it together, live.";

export const Route = createFileRoute("/welcome")({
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
  component: WelcomePage,
});

const AGENDA = [
  "We open your site together and walk the whole thing, page by page",
  "You tell us what to change: copy, colours, photos, offers, sections",
  "We make the changes live on the call, so you see them happen",
  "You leave with a launch date and a page plan for the next 90 days",
];

const inputClass =
  "w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10";

function WelcomePage() {
  const [slots, setSlots] = useState<FreeSlotsResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    business: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);

  useEffect(() => {
    const draft = readClaimDraft();
    if (draft) {
      setValues((prev) => ({
        ...prev,
        name: draft.name || prev.name,
        email: draft.email || prev.email,
        phone: draft.phone || prev.phone,
        business: draft.business || prev.business,
      }));
    }
  }, []);

  useEffect(() => {
    const start = Date.now();
    const end = start + 31 * 24 * 60 * 60 * 1000;
    fetchCalendarFreeSlots(WORKSHOP_CALENDAR_ID, start, end)
      .then((response) => {
        setSlots(response);
        const firstDay = Object.keys(response).find((key) => response[key]?.slots?.length);
        setDay(firstDay ?? null);
      })
      .catch(() => setLoadError("We couldn't load the calendar. Please refresh, or email us."));
  }, []);

  const days = useMemo(() => {
    if (!slots) return [];
    return Object.keys(slots)
      .filter((key) => slots[key]?.slots?.length)
      .sort();
  }, [slots]);

  const times = day && slots ? (slots[day]?.slots ?? []) : [];

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!values.name.trim()) nextErrors["name"] = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      nextErrors["email"] = "Add a valid email.";
    if (values.phone.replace(/\D/g, "").length < 7)
      nextErrors["phone"] = "Add a reachable phone number.";
    if (!slot) nextErrors["slot"] = "Pick a time that works for you.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const [firstName, ...rest] = values.name.trim().split(/\s+/);

    setStatus("sending");
    try {
      await submitCalendarBooking({
        locationId: LOCATION_ID,
        calendarId: WORKSHOP_CALENDAR_ID,
        firstName: firstName ?? "",
        lastName: rest.join(" "),
        email: values.email.trim(),
        phone: values.phone.trim(),
        companyName: values.business.trim() || undefined,
        notes: values.notes.trim() || undefined,
        selectedSlot: slot!,
      });
      setBookedSlot(slot);
      setStatus("done");
    } catch {
      setStatus("idle");
      setErrors({ form: "We couldn't book that slot. Please try another time." });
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
            <span className="mono-label text-[9px] text-muted-foreground">Welcome</span>
          </div>
          <h1 className="display-tight mt-8 max-w-xl text-[clamp(2rem,5vw,3rem)] text-balance text-ink">
            You&rsquo;re in. Book your{" "}
            <span className="serif-accent text-primary">customization workshop.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
            One call with the designer building your site. We customize it together, live, so you
            leave knowing exactly what you have and what to ask for next.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <Eyebrow>{WORKSHOP_CALENDAR_NAME}</Eyebrow>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
              <Check className="size-3 text-signal" strokeWidth={3} />
              <span className="mono-label text-[10px] text-ink/70">Included with your plan</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-5 pb-20 sm:px-8">
        {status === "done" ? (
          <div className="rounded-[26px] border-2 border-signal/35 bg-card p-7 soft-card-lg sm:p-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-signal-soft px-3 py-1">
              <CalendarCheck className="size-3.5 text-signal" strokeWidth={2.6} />
              <span className="mono-label text-[9.5px] text-signal">Call booked</span>
            </span>
            <h2 className="display-tight mt-4 text-[clamp(1.6rem,3.4vw,2.2rem)] text-ink">
              See you then.
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
              {bookedSlot ? (
                <>
                  Your workshop is booked for{" "}
                  <strong className="font-semibold text-ink">
                    {formatSlotDay(bookedSlot.slice(0, 10))} at {formatSlotTime(bookedSlot)}
                  </strong>
                  . A calendar invite is on its way to {values.email || "your inbox"}.
                </>
              ) : (
                "Your workshop is booked. A calendar invite is on its way."
              )}
            </p>
            <ol className="mt-6 space-y-2.5 border-t border-border pt-5">
              {AGENDA.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink"
                >
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ol>
            <Link
              to="/onboarding"
              className="mt-6 flex items-center justify-between rounded-2xl border border-border bg-card px-5 py-4 text-[13px] font-medium text-ink transition-colors hover:bg-secondary"
            >
              Send your build brief while you wait
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-[26px] border border-border bg-card p-6 soft-card-lg sm:p-8"
          >
            {/* day picker */}
            <div>
              <span className="mono-label text-[9px] text-muted-foreground">Pick a day</span>
              {loadError ? (
                <p className="mt-2 rounded-xl border border-alert/30 bg-alert-soft px-3 py-2 text-[12px] text-alert">
                  {loadError}
                </p>
              ) : !slots ? (
                <p className="mt-2 flex items-center gap-2 text-[12.5px] text-muted-foreground">
                  <Loader2 className="size-3.5 animate-spin" /> Loading available times…
                </p>
              ) : days.length === 0 ? (
                <p className="mt-2 text-[12.5px] text-muted-foreground">
                  No open times in the next 31 days. Email{" "}
                  <a
                    href="mailto:hello@freelocalwebsites.com"
                    className="font-medium text-ink underline decoration-border underline-offset-4"
                  >
                    hello@freelocalwebsites.com
                  </a>{" "}
                  and we&rsquo;ll find one.
                </p>
              ) : (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {days.map((key) => {
                    const active = key === day;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setDay(key);
                          setSlot(null);
                        }}
                        className={cn(
                          "cursor-pointer rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all",
                          active
                            ? "border-primary/40 bg-primary/8 text-ink ring-4 ring-primary/10"
                            : "border-border bg-surface-2 text-muted-foreground hover:border-border/80 hover:bg-card hover:text-ink",
                        )}
                      >
                        {formatSlotDay(key)}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* time picker */}
            {times.length > 0 ? (
              <div className="mt-5">
                <span className="mono-label text-[9px] text-muted-foreground">Pick a time</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {times.map((time) => {
                    const active = time === slot;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSlot(time)}
                        className={cn(
                          "cursor-pointer rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all",
                          active
                            ? "border-primary/40 bg-primary/8 text-ink ring-4 ring-primary/10"
                            : "border-border bg-surface-2 text-muted-foreground hover:border-border/80 hover:bg-card hover:text-ink",
                        )}
                      >
                        {formatSlotTime(time)}
                      </button>
                    );
                  })}
                </div>
                {errors["slot"] ? (
                  <p className="mt-1.5 text-[11px] text-alert">{errors["slot"]}</p>
                ) : null}
              </div>
            ) : null}

            {/* details */}
            <div className="mt-6 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
              <label className="block">
                <span className="text-[13px] font-medium text-ink">Your name</span>
                <input
                  className={cn(inputClass, "mt-1.5")}
                  value={values.name}
                  onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Alex Rivera"
                  autoComplete="name"
                />
                {errors["name"] ? (
                  <span className="mt-1 block text-[11px] text-alert">{errors["name"]}</span>
                ) : null}
              </label>
              <label className="block">
                <span className="text-[13px] font-medium text-ink">Email</span>
                <input
                  className={cn(inputClass, "mt-1.5")}
                  value={values.email}
                  onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="alex@studio.com"
                  autoComplete="email"
                  inputMode="email"
                />
                {errors["email"] ? (
                  <span className="mt-1 block text-[11px] text-alert">{errors["email"]}</span>
                ) : null}
              </label>
              <label className="block">
                <span className="text-[13px] font-medium text-ink">Phone</span>
                <input
                  className={cn(inputClass, "mt-1.5")}
                  value={values.phone}
                  onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                  placeholder="(415) 555-0132"
                  autoComplete="tel"
                  inputMode="tel"
                />
                {errors["phone"] ? (
                  <span className="mt-1 block text-[11px] text-alert">{errors["phone"]}</span>
                ) : null}
              </label>
              <label className="block">
                <span className="text-[13px] font-medium text-ink">Business</span>
                <input
                  className={cn(inputClass, "mt-1.5")}
                  value={values.business}
                  onChange={(e) => setValues((prev) => ({ ...prev, business: e.target.value }))}
                  placeholder="Rivera Coaching"
                  autoComplete="organization"
                />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-medium text-ink">Anything you want changed?</span>
                <span className="text-[11px] text-muted-foreground">Optional</span>
              </span>
              <textarea
                className={cn(inputClass, "mt-1.5 min-h-[76px] resize-y")}
                value={values.notes}
                onChange={(e) => setValues((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Swap the hero photo, add our spring offer, change the phone number."
              />
            </label>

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
                  <Loader2 className="size-4 animate-spin" /> Booking your call…
                </>
              ) : (
                "Book my customization call"
              )}
            </button>
            <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
              Included with your plan. Reschedule any time from the invite.
            </p>
          </form>
        )}

        <div className="mt-6 rounded-[20px] border border-border bg-card px-5 py-4 soft-card">
          <span className="mono-label text-[9px] text-muted-foreground">On the call</span>
          <ul className="mt-2.5 space-y-2">
            {AGENDA.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink"
              >
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                  <Check className="size-2.5" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
