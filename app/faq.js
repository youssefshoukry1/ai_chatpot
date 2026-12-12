import { FaqLiquidAccordion } from "../components/ui/faq-liquid-accordion";

const questions = [
  {
    id: "try-the-demo",
    question: "Can I try Shopreply before joining the beta?",
    answer: "Yes. In the live demo, you can ask questions about shipping, returns, and order tracking.",
    link: { label: "live demo", href: "/demo" },
  },
  {
    id: "store-policies",
    question: "Can I use my own store policies?",
    answer: "Yes. Open Edit demo answers in the live demo, replace the sample replies with your own wording, and ask a question to test the change.",
    link: { label: "live demo", href: "/demo#demo-answers" },
  },
  {
    id: "platform-integrations",
    question: "Are Shopify and WooCommerce integrations available yet?",
    answer: "Both are proposed integrations. You can register your interest in the Integrations section and save your platform choice when you join the waitlist.",
    link: { label: "Integrations section", href: "/#integrations" },
  },
];

export default function FAQ() {
  return (
    <div id="faq" className="faq-section">
      <FaqLiquidAccordion
        items={questions}
        title="Frequently asked questions"
        subtitle="Find answers about the demo, store policies, and integrations."
        defaultOpenId="platform-integrations"
      />
    </div>
  );
}
