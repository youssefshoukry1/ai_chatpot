import { FaqLiquidAccordion } from "../components/ui/faq-liquid-accordion";

const questions = [
  {
    id: "try-the-demo",
    question: "Can I try Shopreply before joining the beta?",
    answer: "Yes. Try the live demo without an account or a connected store.",
    link: { label: "live demo", href: "/#demo" },
  },
  {
    id: "store-policies",
    question: "Can I use my own store policies?",
    answer: "The live demo uses sample policies. Support for your own store policies is planned.",
    link: { label: "live demo", href: "/demo" },
  },
  {
    id: "platform-integrations",
    question: "Are Shopify and WooCommerce integrations available yet?",
    answer: "Both are proposed integrations. You can register your interest in the Integrations section and save your platform choice when you join the waitlist.",
    link: { label: "Integrations section", href: "/#integrations" },
  },
  {
    id: "beta-access",
    question: "What happens when I join the waitlist?",
    answer: "We’ll use your email to contact you about beta access. Signing up does not activate a store integration.",
  },
  {
    id: "team-review",
    question: "What happens if a question needs a person?",
    answer: "If no sample policy matches, the demo directs the shopper to your team. It does not create a real support ticket.",
  },
  {
    id: "demo-privacy",
    question: "Should I enter customer data in the demo?",
    answer: "Use fictional details. You can test returns and other policies without real names, addresses or order numbers.",
  },
];

export default function FAQ({
  compact = false,
  items = questions,
  subtitle = "Questions about the demo, beta access and privacy.",
  defaultOpenId = "platform-integrations",
}) {
  return (
    <div id="faq" className="faq-section">
      <FaqLiquidAccordion
        items={items}
        compact={compact}
        title="Frequently asked questions"
        subtitle={subtitle}
        defaultOpenId={defaultOpenId}
      />
    </div>
  );
}
