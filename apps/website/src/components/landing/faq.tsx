import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@stockshift/ui";
import type { SeoFaqItem } from "../seo-faq";

export const landingFaqs: SeoFaqItem[] = [
  {
    question: "Can StockShift work for products beyond rabbit feed?",
    answer:
      "Yes. Rabbit feed is the first example, but the product model supports rice, grain, farm inputs, retail packs, bottles, cases, and other unit-based inventory businesses.",
  },
  {
    question: "How do half bags and quarter bags work?",
    answer:
      "Each product has a main unit and derived units with conversion factors. For example, one half bag can equal 0.5 of a bag and one quarter bag can equal 0.25 of a bag.",
  },
  {
    question: "Can sales reps use it offline?",
    answer:
      "The mobile app is planned around offline-first selling. Reps should be able to clock in, confirm inventory, sell, and close accounts while records queue for online sync.",
  },
  {
    question: "Can one account manage multiple businesses?",
    answer:
      "Yes. StockShift is designed so one owner account can register multiple businesses, each with separate products, reps, inventory, closeouts, and billing status.",
  },
  {
    question: "When will paid plans launch?",
    answer:
      "Paid plans launch after the mobile MVP proves real usage. The SaaS model will support subscription tiers based on business count, reps, and advanced reporting needs.",
  },
];

export function LandingFAQ() {
  return (
    <section
      id="faqs"
      className="relative z-10 mx-auto w-full max-w-4xl border-t border-border px-6 py-24 sm:px-8"
    >
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-3xl font-extrabold text-foreground sm:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h2>
        <p className="text-muted-foreground">
          Practical answers for setting up products, reps, offline selling, and
          SaaS billing.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-card p-6 shadow-sm dark:shadow-none">
        <Accordion type="single" collapsible className="w-full">
          {landingFaqs.map((faq, idx) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
              className={idx === landingFaqs.length - 1 ? "border-b-0" : ""}
            >
              <AccordionTrigger className="text-left text-lg font-bold text-foreground transition-colors hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
