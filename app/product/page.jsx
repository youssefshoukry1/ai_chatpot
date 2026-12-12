import { LocalizedText } from "../landing-language";
import Link from "next/link";
import PageIntro from "../page-intro";

export const metadata = { title: "Product | Shopreply" };

const features = [
  { title: "Start with your store policies", detail: "Use your own wording for delivery estimates, return windows, and tracking instructions.", href: "/demo#demo-answers", action: "Edit sample answers" },
  { title: "See how the reply is grounded", detail: "Compare two return requests against the same sample policy and see which rule shapes each answer.", href: "/#policy-example-heading", action: "See the policy example" },
  { title: "Know when support should step in", detail: "See an example of a case that needs human review and the context the team would receive.", href: "/#handoff-heading", action: "See the handoff example" },
];

export default function ProductPage() {
  return (
    <div className="site-page">
      <PageIntro label="Product" title="Support that follows your store policies" description="Give shoppers useful answers about shipping, returns, and order tracking. Try the workflow with a sample store." actions={[{ label: "Try the live demo", href: "/demo" }]}/>
      <div className="site-page-grid">
        {features.map(({ title, detail, href, action }) => (
          <article className="site-page-card" key={href}>
            <h2><LocalizedText>{title}</LocalizedText></h2><p><LocalizedText>{detail}</LocalizedText></p><Link href={href}><LocalizedText>{action}</LocalizedText></Link>
          </article>
        ))}
      </div>
    </div>
  );
}
