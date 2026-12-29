import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { User } from "@supabase/supabase-js";
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  Check,
  Loader2,
  LogOut,
  Sparkles,
  Wand2,
} from "lucide-react";

import { Logo } from "@/components/site/logo";
import { supabase } from "@/integrations/supabase/client";

const TITLE = "My account — Free Local Websites";
const DESCRIPTION = "Manage your Free Local Websites account, your free build brief and your plan.";

export const Route = createFileRoute("/_authenticated/account")({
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
  component: AccountPage,
});

type Profile = {
  id: string;
  full_name: string | null;
  business_name: string | null;
  phone: string | null;
};

const PROFILE_COLUMNS = "id, full_name, business_name, phone";

async function loadProfile(user: User): Promise<Profile> {
  const { data, error } = await supabase
    .from("profiles")
    .select(PROFILE_COLUMNS)
    .eq("id", user.id)
    .maybeSingle();
  if (error) throw error;
  if (data) return data;

  const meta = (user.user_metadata ?? {}) as { full_name?: string; business_name?: string };
  const { data: created, error: insertError } = await supabase
    .from("profiles")
    .insert({
      id: user.id,
      full_name: meta.full_name?.trim() || null,
      business_name: meta.business_name?.trim() || null,
    })
    .select(PROFILE_COLUMNS)
    .single();
  if (insertError) throw insertError;
  return created;
}

const NEXT_STEPS = [
  {
    title: "Finish your build brief",
    body: "Answer a few questions about your business and we start building.",
    to: "/onboarding" as const,
    label: "Open the brief",
    icon: Wand2,
  },
  {
    title: "Book your workshop",
    body: "On a paid plan, grab a slot and we customize the site with you.",
    to: "/welcome" as const,
    label: "See times",
    icon: CalendarCheck,
  },
  {
    title: "Add CRM, email and SMS",
    body: "Automate follow-up on every lead for $97/mo whenever you're ready.",
    to: "/upgrade" as const,
    label: "See the upgrade",
    icon: Sparkles,
  },
];

function AccountPage() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const profileQuery = useQuery({
    queryKey: ["profile", user.id],
    queryFn: () => loadProfile(user),
  });

  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const profile = profileQuery.data;
    if (!profile) return;
    setFullName(profile.full_name ?? "");
    setBusinessName(profile.business_name ?? "");
    setPhone(profile.phone ?? "");
  }, [profileQuery.data]);

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);

    const { error: updateError } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim() || null,
        business_name: businessName.trim() || null,
        phone: phone.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    setSaving(false);
    if (updateError) {
      setError(updateError.message);
      return;
    }
    setSaved(true);
    void queryClient.invalidateQueries({ queryKey: ["profile", user.id] });
  };

  const handleSignOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/login", replace: true });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="hero-wash">
        <div className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[12.5px] text-muted-foreground transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-3.5" /> Back to site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-[12px] font-medium text-ink transition-colors hover:bg-secondary"
            >
              <LogOut className="size-3.5" /> Sign out
            </button>
          </div>

          <div className="mt-8">
            <Logo />
          </div>

          <span className="mono-label mt-6 inline-flex rounded-full border border-border bg-card px-3 py-1 text-[9px] text-muted-foreground">
            Your account
          </span>
          <h1 className="display-tight mt-3 text-[clamp(1.9rem,4.5vw,2.8rem)] text-balance text-ink">
            Welcome back
            {profileQuery.data?.full_name ? `, ${profileQuery.data.full_name.split(" ")[0]}` : ""}.
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
            Signed in as <span className="font-medium text-ink">{user.email}</span>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-5 pb-20 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="rounded-[24px] border border-border bg-card p-6 soft-card-lg">
            <span className="mono-label text-[9px] text-muted-foreground">Your details</span>
            <h2 className="display-tight mt-2 text-[20px] text-ink">Keep this current.</h2>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">
              We use this on your site and when we call about your build.
            </p>

            <form className="mt-5 space-y-3" onSubmit={handleSave}>
              <label className="block">
                <span className="text-[12.5px] font-medium text-ink">Your name</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Jordan Reyes"
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
                />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-ink">Business name</span>
                <input
                  type="text"
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  placeholder="Reyes Plumbing"
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
                />
              </label>
              <label className="block">
                <span className="text-[12.5px] font-medium text-ink">Phone</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="(910) 555-0142"
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
                />
              </label>

              {error && (
                <p role="alert" className="text-[12px] leading-relaxed text-destructive">
                  {error}
                </p>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={saving || profileQuery.isPending}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[13px] font-semibold text-primary-foreground cta-glow transition-all hover:cta-glow-hover disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {saving ? <Loader2 className="size-3.5 animate-spin" /> : null}
                  Save details
                </button>
                {saved && (
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-signal">
                    <Check className="size-3.5" strokeWidth={3} /> Saved
                  </span>
                )}
              </div>
            </form>
          </section>

          <section className="rounded-[24px] border border-border bg-card p-6 soft-card-lg">
            <span className="mono-label text-[9px] text-muted-foreground">Next steps</span>
            <h2 className="display-tight mt-2 text-[20px] text-ink">Where you left off.</h2>

            <div className="mt-4 space-y-2.5">
              {NEXT_STEPS.map((step) => (
                <Link
                  key={step.title}
                  to={step.to}
                  className="group flex items-start gap-3 rounded-2xl border border-border bg-surface-2 px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-ink/15 hover:bg-card"
                >
                  <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <step.icon className="size-3.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold text-ink">{step.title}</span>
                    <span className="mt-0.5 block text-[11.5px] leading-snug text-muted-foreground">
                      {step.body}
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-semibold text-ink">
                      {step.label}
                      <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
