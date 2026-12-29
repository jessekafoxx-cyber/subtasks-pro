/**
 * The plans configured in More → Payments. IDs are the source of truth; the
 * copy here only mirrors them for the buttons that hand a plan to checkout.
 */

/** Checkout reads its selection from this key. Written on the opening click. */
export const CHECKOUT_SELECTION_KEY = "vibe.checkout.selection.v1";

export type Plan = {
  key: "starter" | "pro" | "grow";
  productId: string;
  priceId: string;
  name: string;
  amount: number;
  cadence: string;
};

export const PLANS: Record<Plan["key"], Plan> = {
  starter: {
    key: "starter",
    productId: "6b3417cab5e2d8de35677e41",
    priceId: "6b3417cab5e2d8de35677e49",
    name: "Starter Plan",
    amount: 0,
    cadence: "free build",
  },
  pro: {
    key: "pro",
    productId: "6b34171b70ff68112e70cd42",
    priceId: "6b34171b70ff68112e70cd4a",
    name: "Pro Plan",
    amount: 50,
    cadence: "per month",
  },
  grow: {
    key: "grow",
    productId: "6b34176a1a861bb72e090e93",
    priceId: "6b34176a1a861bb72e090e9b",
    name: "Grow Plan",
    amount: 97,
    cadence: "per month",
  },
};

/**
 * Hand a single plan to checkout. Call from a click handler (after hydration),
 * then navigate to /checkout — the block only reads the selection.
 */
export function selectPlan(plan: Plan) {
  try {
    localStorage.setItem(
      CHECKOUT_SELECTION_KEY,
      JSON.stringify({ items: [{ priceId: plan.priceId, quantity: 1 }] }),
    );
  } catch {
    /* storage refused — checkout shows its own empty state */
  }
}

/** The plan handed to checkout, used to route people after payment. */
export function readSelectedPlan(): Plan | null {
  try {
    const raw = localStorage.getItem(CHECKOUT_SELECTION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { items?: { priceId?: string }[] };
    const priceId = parsed.items?.[0]?.priceId;
    if (!priceId) return null;
    return Object.values(PLANS).find((plan) => plan.priceId === priceId) ?? null;
  } catch {
    return null;
  }
}
