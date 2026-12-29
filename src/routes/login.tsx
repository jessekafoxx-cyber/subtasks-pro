import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";

import { Logo } from "@/components/site/logo";
import { useSession } from "@/hooks/use-session";
import { supabase } from "@/integrations/supabase/client";

const TITLE = "Login — Free Local Websites";
const DESCRIPTION =
  "Sign in to your Free Local Websites account to manage your site, pages and leads.";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => {
    const target = search["redirect"];
    return typeof target === "string" && target.startsWith("/") && !target.startsWith("//")
      ? { redirect: target }
      : {};
  },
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
  component: LoginPage,
});

const PERKS = [
  "Track your free build from brief to launch",
  "Manage your site, pages and leads in one place",
  "Upgrade to CRM, email and SMS whenever you want",
];

function LoginPage() {
  const navigate = useNavigate();
  const search = Route.useSearch();
  const { session, ready } = useSession();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const destination = search.redirect ?? "/account";

  // Only send a returning visitor on once the session is confirmed valid, so a
  // stale local session can never bounce between here and the account gate.
  useEffect(() => {
    if (!ready || !session) return;
    void supabase.auth.getUser().then(({ data, error }) => {
      if (error || !data.user) {
        void supabase.auth.signOut({ scope: "local" });
        return;
      }
      navigate({ href: destination, replace: true });
    });
  }, [ready, session, destination, navigate]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);

    try {
      if (mode === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/account`,
            data: {
              full_name: fullName.trim(),
              business_name: businessName.trim(),
            },
          },
        });
        if (signUpError) throw signUpError;

        if (!data.session) {
          setNotice("Check your email to confirm your account, then sign in here.");
          setMode("signin");
          return;
        }
        navigate({ href: destination, replace: true });
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInError) throw signInError;
      navigate({ href: destination, replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="hero-wash flex min-h-screen flex-col items-center justify-center px-5 py-16">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-[12.5px] text-muted-foreground transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-3.5" /> Back to site
      </Link>

      <div className="w-full max-w-md rounded-[26px] border border-border bg-card p-7 soft-card-lg sm:p-8">
        <Logo />
        <h1 className="display-tight mt-6 text-[27px] text-ink">
          {mode === "signin" ? "Welcome back." : "Create your account."}
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          {mode === "signin"
            ? "Sign in to manage your site, pages and leads."
            : "One account for your free build, your pages and everything after."}
        </p>

        <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <>
              <label className="block">
                <span className="text-[12.5px] font-medium text-ink">Your name</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Jordan Reyes"
                  autoComplete="name"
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
                  autoComplete="organization"
                  className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
                />
              </label>
            </>
          )}

          <label className="block">
            <span className="text-[12.5px] font-medium text-ink">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@business.com"
              autoComplete="email"
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
            />
          </label>
          <label className="block">
            <span className="text-[12.5px] font-medium text-ink">Password</span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-[12px] leading-relaxed text-destructive"
            >
              {error}
            </p>
          )}
          {notice && (
            <p
              role="status"
              className="rounded-xl border border-signal/30 bg-signal-soft px-3 py-2 text-[12px] leading-relaxed text-signal"
            >
              {notice}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground cta-glow transition-all hover:cta-glow-hover disabled:cursor-not-allowed disabled:opacity-70"
          >
            {busy ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <>
                {mode === "signin" ? "Sign in" : "Create account"}
                <ArrowRight className="size-3.5" strokeWidth={2.4} />
              </>
            )}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setMode((current) => (current === "signin" ? "signup" : "signin"));
            setError(null);
            setNotice(null);
          }}
          className="mt-4 w-full cursor-pointer text-center text-[12.5px] text-muted-foreground transition-colors hover:text-ink"
        >
          {mode === "signin" ? (
            <>
              New here? <span className="font-semibold text-ink">Create an account</span>
            </>
          ) : (
            <>
              Already have an account? <span className="font-semibold text-ink">Sign in</span>
            </>
          )}
        </button>

        <ul className="mt-6 space-y-2 border-t border-border pt-5">
          {PERKS.map((perk) => (
            <li key={perk} className="flex items-start gap-2 text-[12px] leading-snug text-ink/80">
              <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-signal-soft text-signal">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
              {perk}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2.5">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">
            No contracts, cancel anytime. We never sell your details.
          </p>
        </div>
      </div>
    </div>
  );
}
