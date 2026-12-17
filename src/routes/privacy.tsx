import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Free Local Websites" },
      {
        name: "description",
        content:
          "What Free Local Websites collects from your free build request and how it is used.",
      },
      { property: "og:title", content: "Privacy — Free Local Websites" },
      {
        property: "og:description",
        content: "What we collect from your free build request and how it is used.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="December 2026"
      intro="We collect the minimum needed to build your site and reply to you. We do not sell your data, and we do not add you to a list you didn't ask for."
      sections={[
        {
          heading: "What we collect",
          body: [
            "When you request a free build we collect your name, email, phone number, business name, industry, what you sell, your main goal and your style preference. A logo upload is optional.",
            "When your site is live we process the leads it captures on your behalf — those belong to you.",
          ],
        },
        {
          heading: "How we use it",
          body: [
            "Your build request is used to design and deliver your site, and to contact you about it. Nothing else.",
            "We do not sell or rent your information to third parties, and we do not use your content to train public models.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "We use the minimum required to keep you signed in and to understand which pages are working. No advertising trackers.",
          ],
        },
        {
          heading: "Your rights",
          body: [
            "You can ask us for a copy of your data, correct it, or have it deleted at any time by emailing hello@freelocalwebsites.com. We respond within 30 days.",
          ],
        },
      ]}
    />
  );
}
