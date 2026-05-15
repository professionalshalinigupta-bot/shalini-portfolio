import { FAQAccordion } from "@/components/FAQAccordion";
import { SectionHeader } from "@/components/SectionHeader";

const faqs = [
  {
    question: "How do I know this will work?",
    answer:
      "We start by diagnosing your market, offer, current visibility, funnel, and sales process. If there is no clear path to stronger inquiries, you will hear that early. The work is measured against lead quality, cost, conversion actions, and sales conversations, not vanity metrics."
  },
  {
    question: "What if I've tried marketing before?",
    answer:
      "That is common. Most failed marketing happens because the pieces were disconnected: unclear offer, weak follow-up, wrong campaign objective, poor landing page, or no retargeting. We look at what happened, keep what has signal, and rebuild the missing structure."
  },
  {
    question: "Do you offer contracts?",
    answer:
      "The focus is on practical working relationships, not locking you into something that is not creating value. Some projects are fixed-scope, while ongoing growth support is reviewed around clear goals and performance checkpoints."
  },
  {
    question: "How long does it take?",
    answer:
      "You can usually see early signal within the first few weeks once campaigns and funnel improvements are live. Stronger patterns often become clearer over 60 to 90 days because ads, messaging, audiences, and follow-up need real data to improve."
  },
  {
    question: "How do you measure results?",
    answer:
      "We track the metrics that matter for your business: inquiry volume, lead quality, cost per lead, landing page actions, WhatsApp starts, booked calls, campaign conversion rates, and sales feedback. Reporting is simple, readable, and tied to decisions."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="section-pad bg-white">
      <div className="container-shell">
        <SectionHeader
          eyebrow="FAQ"
          title="Clear answers before you take the next step."
          description="A good strategy call should feel useful before you ever become a client."
        />
        <FAQAccordion items={faqs} />
      </div>
    </section>
  );
}
