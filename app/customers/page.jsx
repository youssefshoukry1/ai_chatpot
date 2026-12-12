import { LocalizedText } from "../landing-language";
import Link from "next/link";
import { ArrowDown, ArrowRight, PackageSearch, RotateCcw, Truck } from "lucide-react";
import { CustomerCard, CustomersGrid } from "./animated-grid";
import ReturnScenario from "./return-scenario";

export const metadata = {
  title: "Customers | Shopreply",
  description: "See how Shopreply can answer common shipping, returns, and order-tracking questions for online stores.",
};

const examples = [
  { title: "Shipping", question: "How long does standard shipping take?", href: "/solutions/shipping", Icon: Truck },
  { title: "Returns", question: "Can I exchange this for the next size up?", href: "/solutions/returns", Icon: RotateCcw },
  { title: "Order tracking", question: "Where can I see my latest tracking update?", href: "/solutions/order-tracking", Icon: PackageSearch },
];

export default function CustomersPage() {
  return (
    <div className="customers-page">
      <section className="customers-hero" aria-labelledby="customers-heading">
        <header className="customers-intro">
          <p className="site-page-label"><LocalizedText>{"For online stores"}</LocalizedText></p>
          <h1 id="customers-heading"><LocalizedText>{"Built for stores that take support seriously."}</LocalizedText></h1>
          <p className="customers-description"><LocalizedText>{"See how Shopreply answers the shipping, returns, and tracking questions shoppers ask every day, using your store’s own policies."}</LocalizedText></p>
          <a className="customers-button" href="#customer-examples"><LocalizedText>{"Explore examples"}</LocalizedText> <ArrowDown size={16} aria-hidden="true"/></a>
        </header>
        <ReturnScenario/>
      </section>
      <section className="customers-examples" id="customer-examples" aria-labelledby="customer-examples-heading">
        <h2 id="customer-examples-heading"><LocalizedText>{"Questions your shoppers already ask"}</LocalizedText></h2>
        <CustomersGrid>
          {examples.map(({ title, question, href, Icon }) => (
            <CustomerCard key={href}>
              <span className="customers-card-icon"><Icon size={20} aria-hidden="true"/></span>
              <h3><LocalizedText>{title}</LocalizedText></h3>
              <p>“<LocalizedText>{question}</LocalizedText>”</p>
              <Link href={href}><LocalizedText>{`Explore ${title}`}</LocalizedText> <ArrowRight size={15} aria-hidden="true"/></Link>
            </CustomerCard>
          ))}
        </CustomersGrid>
      </section>
      <section className="customers-signup" aria-labelledby="customer-signup-heading">
        <div>
          <h2 id="customer-signup-heading"><LocalizedText>{"Try Shopreply for your store."}</LocalizedText></h2>
          <p><LocalizedText>{"Test a sample conversation or join the waitlist for early access."}</LocalizedText></p>
        </div>
        <div className="customers-signup-actions">
          <Link className="customers-button" href="/#waitlist"><LocalizedText>{"Get early access"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
          <Link className="customers-button customers-button-outline" href="/demo"><LocalizedText>{"Try the demo"}</LocalizedText></Link>
        </div>
      </section>
    </div>
  );
}
