import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Eyebrow, GiantWord, SectionHeading } from "./ui-bits";

const FAQS = [
  {
    q: "Is the website really free?",
    a: "Yes. We design and build your first custom site before you pay anything — no deposit, no card on file, no invoice. You only start paying if you decide to keep it live on the $50/mo Unlimited Plan.",
  },
  {
    q: "What's the catch?",
    a: "There isn't a hidden one. We make money when you stay on the plan, so it's in our interest to build something you actually want to keep. The only cost outside the plan is AI usage, billed at cost plus a small markup.",
  },
  {
    q: "What if I don't like it?",
    a: "Tell us what to change — revisions before launch are unlimited. If it's still not right for you, walk away and pay nothing. No awkward call, no cancellation form.",
  },
  {
    q: "Do I own my site?",
    a: "Your content, your domain and your leads are yours. Copy, images and assets you provide stay yours, and you can export your content at any time. The site itself runs on our platform while your plan is active.",
  },
  {
    q: "Do I need tech skills?",
    a: "None. You describe what you want in plain English — 'add a pricing section', 'make the hero warmer', 'build a page for the spring promo' — and it's done.",
  },
  {
    q: "What do I need to get started?",
    a: "Six answers: your business name, what you sell, the town or area you serve, your main goal (leads, bookings or sales), the style you like, and your logo if you have one. Photos help but nothing is required — if you have a Google Business Profile, we can pull most of it ourselves.",
  },
  {
    q: "What can you build for my business?",
    a: "A full site for your trade and your town, plus service pages, promo and seasonal pages, booking and quote pages, event and waitlist pages, and funnels. If it's a page a local customer would land on, we can build it.",
  },
  {
    q: 'What does "unlimited" mean?',
    a: "Unlimited pages, funnels and sites on your plan — no per-page fees, no caps on how many you launch. AI usage is metered and billed at cost plus a small markup, so heavy usage costs a little more.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. It's month to month with no contract. Cancel whenever you like and your site stays live until the end of the paid period.",
  },
  {
    q: "How fast is it ready?",
    a: "Most first builds are ready as a live preview in 48–72 hours. New pages after that usually land within a day, often within the hour.",
  },
  {
    q: "What happens after 14 days if I don't continue?",
    a: "The preview is taken down and nothing is charged. If you come back later, we can usually restore the build from your brief.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="band-wash-soft relative scroll-mt-24 overflow-hidden border-t border-border px-5 py-16 sm:px-8 sm:py-24"
    >
      <GiantWord className="-top-2">answers</GiantWord>

      <div className="relative mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <Eyebrow>FAQ</Eyebrow>
          <SectionHeading className="mt-3">Questions, answered properly.</SectionHeading>
        </div>

        <div className="rounded-[22px] border border-border taffy-card px-5 sm:px-7">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`item-${index}`}
                className="border-border/70 last:border-b-0"
              >
                <AccordionTrigger className="gap-4 py-4 font-display text-[14.5px] font-semibold tracking-tight text-ink hover:no-underline sm:text-[15.5px]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 pr-6 text-[13.5px] leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
