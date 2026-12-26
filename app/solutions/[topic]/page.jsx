import SolutionExtras from "../solution-extras";
import ServiceGuide from "../service-guide";
import { notFound } from "next/navigation";
import PageIntro from "../../page-intro";
import SolutionExample from "../shipping-example";

const solutions = {
  shipping: {
    label: "Shipping",
    title: "Set delivery expectations before checkout",
    description: "A shopper wants to know whether a gift will arrive in time. Shopreply can explain your standard delivery window without promising a specific date.",
    heading: "Shipping times and costs",
    policy: [
      ["Delivery estimate", "Say when the clock starts. If packing takes extra time, list it separately from the carrier’s transit time."],
      ["Free shipping", "List the minimum order value and eligible regions. This example uses free standard shipping over $75."],
      ["When to involve your team", "If a gift must arrive by Friday, ask your team to check the destination and dispatch cutoff before confirming."]
    ],
    facts: [
      ["Shipping method", "Standard shipping"],
      ["Delivery time", "3–5 business days"]
    ],
    question: "How long does standard shipping take, and when is it free?",
    reply: "Standard shipping takes 3–5 business days. Shipping is free on orders over $75.",
    planned: "The demo uses sample rates. Connecting your store’s shipping rules is planned. It cannot quote a live rate for a postcode."
  },
  returns: {
    label: "Returns",
    title: "Help shoppers start a return",
    description: "A customer bought the wrong size and needs to know whether the item still qualifies. Shopreply explains the deadline, condition requirements and first step.",
    heading: "Return eligibility",
    policy: [
      ["Return window", "Specify whether the window starts at purchase or delivery. The sample store counts 30 days from delivery."],
      ["Condition and exclusions", "Explain what counts as unused and flag any exclusions, such as personalized items, before giving return instructions."],
      ["When to involve your team", "Ask your team to review damaged goods or late requests before offering a refund or exchange."]
    ],
    facts: [
      ["Item condition", "Unused"],
      ["Return window", "30 days from delivery"]
    ],
    question: "I picked the wrong size. How do I return an unused jacket?",
    reply: "You can return unused items within 30 days of delivery. Reply to your order confirmation to get started.",
    planned: "The demo explains a sample policy. Connecting your own return rules is planned. The demo cannot authorize a return or issue a refund."
  },
  "order-tracking": {
    label: "Order tracking",
    title: "Help customers find a missing tracking link",
    description: "A shopper has an order number but no tracking link. Shopreply explains which email to look for and how to reach your team if it never arrived.",
    heading: "Tracking instructions",
    policy: [
      ["Confirmation emails", "Distinguish the order receipt from the dispatch email. In this example, the tracking link arrives when the parcel ships."],
      ["Missing link", "Tell shoppers which sender to search for and how to request a new link using their order confirmation."],
      ["When to involve your team", "If tracking stops updating or a parcel is marked delivered but missing, your team should check the carrier record."]
    ],
    facts: [
      ["Where to look", "Dispatch email"],
      ["If it’s missing", "Contact the store"]
    ],
    question: "I only have my order confirmation. Where is my tracking link?",
    reply: "Use the tracking link in your shipping confirmation email. If you haven't received it, reply to your order confirmation for help.",
    planned: "The demo gives tracking instructions. Store connections are planned. It cannot look up a real parcel or check carrier scans."
  }
};

async function getSolution(params) {
  const { topic } = await params;
  if (!Object.hasOwn(solutions, topic)) notFound();
  return solutions[topic];
}

export function generateStaticParams() {
  return Object.keys(solutions).map(topic => ({ topic }));
}

export async function generateMetadata({ params }) {
  const { label, description } = await getSolution(params);
  return { title: `${label} | Shopreply`, description };
}

export default async function SolutionPage({ params }) {
  const { topic } = await params;
  const solution = await getSolution(params);
  if (topic === "shipping" || topic === "returns") return <ServiceGuide slug={topic} solution={solution}/>;
  const { label, title, description, question } = solution;
  return (
    <>
    <div className="site-page">
      <PageIntro label={label} title={title} description={description} actions={[
        { label: "Try the live demo", href: "/demo?question=" + encodeURIComponent(question) + "#demo" },
        { label: "Get early access", href: "/#waitlist" },
      ]}/>
      <SolutionExample topic={topic} solution={solution}/>
    </div>
    <SolutionExtras/>
    </>
  );
}
