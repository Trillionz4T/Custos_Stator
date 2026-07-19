import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What's the typical timeline for a project?",
    a: "Most Business and Premium builds take 2–3 weeks from signed scope to launch. Enterprise systems with CRM or payment integrations typically run 4–6 weeks, depending on complexity.",
  },
  {
    q: "Do I need to know exactly what I want before reaching out?",
    a: "No. Most projects arrive as a business problem, not a finished spec. The discovery call exists to help translate that into a clear scope together.",
  },
  {
    q: "Can I hire you for just one service — say, only the website?",
    a: "Yes. Web, AI, and geospatial work are offered independently or combined. Most clients start with one and add the others later as the need comes up.",
  },
  {
    q: "How does payment work?",
    a: "Projects are scoped with a fixed price and split into milestone payments — typically a deposit to begin, with the balance tied to delivery stages, not just a lump sum at the end.",
  },
  {
    q: "Do you work with clients outside Nairobi?",
    a: "Yes — the team is Nairobi-based but remote-ready, and works with clients across Kenya and beyond.",
  },
  {
    q: "What happens after the site or system launches?",
    a: "You own everything outright once final payment clears. Ongoing hosting, maintenance, and SEO monitoring are available as optional monthly retainers — never required.",
  },
];

const FAQS = () => {
  return (
    <div className="mt-10 mb-10 w-full rounded-3xl border border-white/10 bg-umber/20 md:py-10 py-6">
      <div className="p-10 md:p-4 md:px-20">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-10 bg-gold/60" />
          <span className="eyebrow">FAQ</span>
        </div>
        <div className="font-display text-3xl font-bold text-bone md:text-6xl">
          Have questions?
        </div>
        <div className="font-display text-3xl font-semibold text-gold md:text-6xl">
          Get answers.
        </div>

        <Accordion type="single" collapsible className="mt-8">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left text-bone hover:text-gold">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-bone/60">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};

export default FAQS;