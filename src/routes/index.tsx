import { createFileRoute } from "@tanstack/react-router";

import { BuildFormProvider } from "@/components/site/build-form";
import { Comparison } from "@/components/site/comparison";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { TemlisFeatureSection } from "@/components/site/temlis-feature-section";
import { LastChance } from "@/components/site/last-chance";
import { LogoGrid } from "@/components/site/logo-grid";
import { Nav } from "@/components/site/nav";
import { Outcomes } from "@/components/site/outcomes";
import { PageLibrary } from "@/components/site/page-library";
import { PerfectFor } from "@/components/site/perfect-for";
import { Pricing } from "@/components/site/pricing";
import { RiskReversal } from "@/components/site/risk-reversal";
import { SavingsCalculator } from "@/components/site/savings-calculator";
import { ShowcaseStrip } from "@/components/site/showcase-strip";
import { TopBar } from "@/components/site/top-bar";
import { ValueSection } from "@/components/site/value-section";

const TITLE = "Subtasks — Free custom website, then unlimited pages for $50/mo";
const DESCRIPTION =
  "We design and build your conversion-ready website free. Then launch unlimited pages, funnels and sites for $50/mo — just describe what you need.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <BuildFormProvider>
      <div className="min-h-screen bg-background">
        <TopBar />
        <Nav />
        <main>
          <Hero />
          <ShowcaseStrip />
          <LogoGrid />
          <PageLibrary />
          <ValueSection />
          <TemlisFeatureSection />
          <SavingsCalculator />
          <Comparison />
          <Outcomes />
          <RiskReversal />
          <Pricing />
          <PerfectFor />
          <Faq />
          <LastChance />
        </main>
        <Footer />
      </div>
    </BuildFormProvider>
  );
}
