import { createFileRoute } from "@tanstack/react-router";

import { AiStudioVslSection } from "@/components/site/ai-studio-vsl";
import { BuildFormProvider } from "@/components/site/build-form";
import { Comparison } from "@/components/site/comparison";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { LastChance } from "@/components/site/last-chance";
import { LogoGrid } from "@/components/site/logo-grid";
import { Nav } from "@/components/site/nav";
import { Outcomes } from "@/components/site/outcomes";
import { PerfectFor } from "@/components/site/perfect-for";
import { PreviewSitesGallery } from "@/components/site/preview-sites-gallery";
import { Pricing } from "@/components/site/pricing";
import { RiskReversal } from "@/components/site/risk-reversal";
import { SavingsCalculator } from "@/components/site/savings-calculator";
import { StartHere } from "@/components/site/start-here";
import { TemlisFeatureSection } from "@/components/site/temlis-feature-section";
import { TopBar } from "@/components/site/top-bar";
import { ValueSection } from "@/components/site/value-section";

const TITLE = "Free Local Websites — We'll build your website for free";
const DESCRIPTION =
  "We design and build local businesses a conversion-ready website free, live in 48–72 hours. Then unlimited pages for $50/mo — just describe what you need.";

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
          {/* 1. Hero */}
          <Hero />

          {/* 2. How it works after hero */}
          <HowItWorks />

          {/* 3. A site built to convert section */}
          <TemlisFeatureSection />

          {/* 4. Built to bring in local customers section after that */}
          <ValueSection />

          {/* Client proof & getting started */}
          <LogoGrid />
          <StartHere />

          {/* Savings calculator, comparison & guarantee */}
          <SavingsCalculator />
          <Comparison />
          <RiskReversal />

          {/* 5. Pricing Table (2 boxes: $0 custom build + $50/mo unlimited) */}
          <Pricing />

          {/* 6. Site Gallery beneath Pricing (like reference image: Preview sites you can have built for free) */}
          <PreviewSitesGallery />

          {/* Perfect for you & FAQ */}
          <PerfectFor />
          <Faq />

          {/* 7. New AI Studio VSL Walkthrough Section */}
          <AiStudioVslSection />

          {/* 8. Still on the fence section below the new VSL section */}
          <Outcomes />

          {/* 9. Final urgency callout */}
          <LastChance />
        </main>
        <Footer />
      </div>
    </BuildFormProvider>
  );
}
