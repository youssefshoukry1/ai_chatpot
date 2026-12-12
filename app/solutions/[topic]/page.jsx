import { LocalizedText } from "../../landing-language";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageIntro from "../../page-intro";
import ShippingExample from "../shipping-example";

const solutions = {
  shipping: {
    label: "Shipping",
    title: "Answer shipping questions before checkout",
    description: "Help shoppers understand delivery estimates, shipping costs, and where your store delivers.",
  },
  returns: {
    label: "Returns",
    title: "Make your return policy easier to follow",
    description: "Explain return windows and eligibility, and tell shoppers how to start a return or exchange.",
    question: "My order arrived 12 days ago. Can I return it?",
    reply: "You’re within the sample store’s 30-day return window. If the item is unused, reply to your order confirmation to request a return.",
    policy: "Specify the return window, the condition items need to be in, and how shoppers should contact your team.",
  },
  "order-tracking": {
    label: "Order tracking",
    title: "Help shoppers find their tracking updates",
    description: "Point customers to their shipping confirmation and explain what to do when a tracking link is missing.",
    question: "Where can I see the latest update on my order?",
    reply: "Open the tracking link in your shipping confirmation. If you haven’t received that email, check your spam folder or reply to your order confirmation for help.",
    policy: "Explain when tracking emails are sent and where shoppers can get help with missing updates.",
  },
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
  const { label, title, description, question, reply, policy } = await getSolution(params);
  return (
    <div className="site-page">
      <PageIntro label={label} title={title} description={description} actions={[{ label: "Try the live demo", href: "/demo" }, { label: "Edit sample answers", href: "/demo#demo-answers" }]}/>
      {topic === "shipping" ? <ShippingExample/> : <div className="site-page-grid site-page-grid-two">
        <article className="site-page-card"><h2><LocalizedText>{"What to include in your policy"}</LocalizedText></h2><p><LocalizedText>{policy}</LocalizedText></p></article>
        <article className="site-page-card site-page-sample">
          <h2><LocalizedText>{"Sample conversation"}</LocalizedText></h2><p className="site-page-question"><LocalizedText>{question}</LocalizedText></p><p><LocalizedText>{reply}</LocalizedText></p>
          <Link href={{ pathname: "/demo", query: { question }, hash: "demo" }}><LocalizedText>{"Try this question"}</LocalizedText></Link>
        </article>
      </div>}
    </div>
  );
}
