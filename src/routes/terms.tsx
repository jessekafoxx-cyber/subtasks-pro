import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/legal-page";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — Free Local Websites" },
      {
        name: "description",
        content: "The terms that cover your free build and the Free Local Websites Unlimited Plan.",
      },
      { property: "og:title", content: "Terms — Free Local Websites" },
      {
        property: "og:description",
        content: "Terms covering your free build and the Unlimited Plan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="December 2026"
      intro="Plain-English terms for your free build and the Free Local Websites Unlimited Plan. If something here is unclear, email us and we'll explain it."
      sections={[
        {
          heading: "1. The free build",
          body: [
            "We design and build one custom website for you before any payment is due. The build is delivered as a live preview and stays available for 14 days.",
            "If you decide not to continue, the preview is removed and you are not charged. There is no invoice and no cancellation fee.",
          ],
        },
        {
          heading: "2. The Unlimited Plan",
          body: [
            "The Unlimited Plan is $50 per month, billed monthly, with no long-term contract. It includes your custom site hosted on your domain, unlimited pages, funnels and sites, and access to the full page library.",
            "AI usage is metered and billed at cost plus a small markup. We show usage in your account so there are no surprises.",
          ],
        },
        {
          heading: "3. Your content",
          body: [
            "Copy, images, logos and leads you provide or generate remain yours. You can export your content at any time.",
            "The site itself runs on our platform while your plan is active. If you cancel, the site comes down at the end of the paid period.",
          ],
        },
        {
          heading: "4. Fair use",
          body: [
            "Unlimited means unlimited pages, not unlimited abuse. We may pause accounts that use the platform for spam, illegal content, or activity that degrades service for other customers.",
          ],
        },
        {
          heading: "5. Cancellation",
          body: [
            "You can cancel any time from your account. Access continues until the end of the current billing period, and we do not pro-rate partial months.",
          ],
        },
      ]}
    />
  );
}
