import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Lock } from "lucide-react";

import { Logo } from "@/components/site/logo";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Free Local Websites" },
      {
        name: "description",
        content: "Sign in to your Free Local Websites account to manage your site and pages.",
      },
      { property: "og:title", content: "Login — Free Local Websites" },
      {
        property: "og:description",
        content: "Sign in to manage your Free Local Websites site and pages.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="hero-wash flex min-h-screen flex-col items-center justify-center px-5 py-16">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-[12.5px] text-muted-foreground transition-colors hover:text-ink"
      >
        <ArrowLeft className="size-3.5" /> Back to site
      </Link>

      <div className="w-full max-w-sm rounded-[24px] border border-border bg-card p-7 soft-card-lg">
        <Logo />
        <h1 className="display-tight mt-6 text-[26px] text-ink">Welcome back.</h1>
        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
          Sign in to manage your site, pages and leads.
        </p>

        <form className="mt-6 space-y-3" onSubmit={(event) => event.preventDefault()}>
          <label className="block">
            <span className="text-[12.5px] font-medium text-ink">Email</span>
            <input
              type="email"
              placeholder="you@business.com"
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
            />
          </label>
          <label className="block">
            <span className="text-[12.5px] font-medium text-ink">Password</span>
            <input
              type="password"
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-xl border border-border bg-surface-2 px-3.5 py-2.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary/50 focus:bg-card focus:ring-4 focus:ring-primary/10"
            />
          </label>
          <button
            type="submit"
            className="mt-2 w-full cursor-pointer rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground cta-glow transition-all hover:cta-glow-hover"
          >
            Sign in
          </button>
        </form>

        <div className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-surface-2 px-3 py-2.5">
          <Lock className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
          <p className="text-[11.5px] leading-relaxed text-muted-foreground">
            Accounts are a demo for now — real sign-in turns on once Cloud is connected to this
            project.
          </p>
        </div>
      </div>
    </div>
  );
}
