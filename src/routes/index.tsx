import { createFileRoute } from "@tanstack/react-router";

import { AiStudioVslSection } from "@/components/site/ai-studio-vsl";
import { BuildFormProvider } from "@/components/site/build-form";
import { Comparison } from "@/components/site/comparison";
import { Faq } from "@/components/site/faq";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { HowItWorks } from "@/components/site/how-it-works";
import { FayettevilleProof } from "@/components/site/fayetteville-proof";
import { LastChance } from "@/components/site/last-chance";
import { Nav } from "@/components/site/nav";
import { Outcomes } from "@/components/site/outcomes";
import { PerfectFor } from "@/components/site/perfect-for";
import { PreviewSitesGallery } from "@/components/site/preview-sites-gallery";
import { Pricing } from "@/components/site/pricing";
import { SavingsCalculator } from "@/components/site/savings-calculator";
import { TemlisFeatureSection } from "@/components/site/temlis-feature-section";
import { TopBar } from "@/components/site/top-bar";
import { PageRails, SectionRule } from "@/components/site/ui-bits";
import { useCardSpotlight } from "@/hooks/use-card-spotlight";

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
  useCardSpotlight();

  return (
    <BuildFormProvider>
      <div className="min-h-screen bg-background">
        <TopBar />
        <Nav />
        <main className="relative isolate overflow-hidden">
          {/* One continuous canvas: soft washes that fade out instead of cutting */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[14%] h-[760px] w-[1240px] -translate-x-1/2 rounded-full bg-lavender/45 blur-[150px]" />
            <div className="absolute left-1/2 top-[44%] h-[820px] w-[1160px] -translate-x-1/2 rounded-full bg-blush/40 blur-[160px]" />
            <div className="absolute left-1/2 top-[74%] h-[760px] w-[1240px] -translate-x-1/2 rounded-full bg-lavender/40 blur-[160px]" />
          </div>

          <PageRails />

          {/* 1. Hero */}
          <Hero />

          <SectionRule />
          <HowItWorks />

          <SectionRule />
          <TemlisFeatureSection />

          <SectionRule />
          <FayettevilleProof />

          <SectionRule />
          <Pricing />

          <SectionRule />
          <SavingsCalculator />
          <Comparison />

          <SectionRule />
          <PreviewSitesGallery />
          <PerfectFor />

          <SectionRule />
          <AiStudioVslSection />

          <SectionRule />
          <Outcomes />

          <SectionRule />
          <Faq />

          <LastChance />
        </main>
        <Footer />
      </div>
    </BuildFormProvider>
  );
}
