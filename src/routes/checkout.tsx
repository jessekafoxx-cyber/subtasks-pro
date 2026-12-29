import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { PaymentCheckoutBlock, type CheckoutOrder } from "@/integrations/payments";
import { Logo } from "@/components/site/logo";
import { Eyebrow } from "@/components/site/ui-bits";
import { readSelectedPlan } from "@/lib/plans";

const TITLE = "Secure checkout — Free Local Websites";
const DESCRIPTION =
  "Claim your free local website build or start the $50/mo Unlimited Plan. No contracts, cancel anytime.";

export const Route = createFileRoute("/checkout")({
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
  component: CheckoutPage,
});

/**
 * A paid plan books the customization workshop; a $0 free build goes straight
 * to the onboarding brief. Order totals decide, with the plan handed to
 * checkout as a fallback for $0-today subscriptions.
 */
function isPaidOrder(order: CheckoutOrder) {
  if (order.totals.totalDueToday > 0) return true;
  if (order.lines.some((line) => line.unitAmount > 0)) return true;
  return (readSelectedPlan()?.amount ?? 0) > 0;
}

function CheckoutPage() {
  const navigate = useNavigate();

  const handleSuccess = (order: CheckoutOrder) => {
    navigate({ to: isPaidOrder(order) ? "/welcome" : "/onboarding", replace: true });
  };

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
            <span className="mono-label text-[9px] text-muted-foreground">Secure checkout</span>
          </div>
          <h1 className="display-tight mt-8 max-w-xl text-[clamp(2rem,5vw,3rem)] text-balance text-ink">
            Claim your <span className="serif-accent text-primary">spot.</span>
          </h1>
          <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-muted-foreground">
            One step, then we start building. Nothing renews without you, and you can cancel or
            pause any time.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-1.5">
            <Eyebrow>No contracts</Eyebrow>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5">
              <ShieldCheck className="size-3 text-signal" strokeWidth={2.6} />
              <span className="mono-label text-[10px] text-ink/70">Cancel anytime</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-6">
        <div className="rounded-[26px] border border-border bg-card p-5 soft-card-lg sm:p-7">
          <PaymentCheckoutBlock onSuccess={handleSuccess} />
        </div>
      </div>
    </div>
  );
}
