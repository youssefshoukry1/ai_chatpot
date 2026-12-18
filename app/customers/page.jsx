import { LocalizedText } from "../landing-language";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import SectionReveal from "../section-reveal";
import StoreTypes from "../store-types";
import ReturnScenario from "./return-scenario";

export const metadata = {
  title: "Use Cases | Shopreply",
  description: "Explore support scenarios for fashion, home furnishings and beauty stores.",
};

export default function UseCasesPage() {
  return (
    <div className="customers-page">
      <section className="customers-hero" aria-labelledby="customers-heading">
        <header className="customers-intro">
          <p className="site-page-label"><LocalizedText>{"Use Cases"}</LocalizedText></p>
          <h1 id="customers-heading"><LocalizedText>{"Different stores, different questions."}</LocalizedText></h1>
          <p className="customers-description"><LocalizedText>{"See how Shopreply could use your store policies to answer questions about clothing sizes, furniture delivery and beauty bundles."}</LocalizedText></p>
          <a className="customers-button" href="#customer-examples"><LocalizedText>{"Explore examples"}</LocalizedText> <ArrowDown size={16} aria-hidden="true"/></a>
        </header>
        <ReturnScenario/>
      </section>
      <SectionReveal><StoreTypes/></SectionReveal>
      <section className="customers-signup" aria-labelledby="customer-signup-heading">
        <div>
          <h2 id="customer-signup-heading"><LocalizedText>{"Get early access to Shopreply"}</LocalizedText></h2>
          <p><LocalizedText>{"Join the waitlist for a beta invitation."}</LocalizedText></p>
        </div>
        <div className="customers-signup-actions">
          <Link className="customers-button" href="/#waitlist"><LocalizedText>{"Get early access"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
          <Link className="customers-button customers-button-outline" href="/demo"><LocalizedText>{"Try the demo"}</LocalizedText></Link>
        </div>
      </section>
    </div>
  );
}
