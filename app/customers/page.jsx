import { LocalizedText } from "../landing-language";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import ReturnScenario from "./return-scenario";
import { Suspense } from "react";
import { IndustryExample } from "../industries";

export const metadata = {
  title: "Use Cases | Shopreply",
  description: "Explore support scenarios for fashion, home furnishings and beauty stores.",
};

export default function UseCasesPage() {
  return (
    <div className="customers-page">
      <Suspense fallback={null}><IndustryExample/></Suspense>
      <section className="customers-hero" aria-labelledby="customers-heading">
        <header className="customers-intro">
          <p className="site-page-label"><LocalizedText>{"Use Cases"}</LocalizedText></p>
          <h1 id="customers-heading"><LocalizedText>{"Different stores, different questions."}</LocalizedText></h1>
          <p className="customers-description"><LocalizedText>{"See how Shopreply could use your store policies to answer questions about clothing sizes, furniture delivery and beauty bundles."}</LocalizedText></p>
          <Link className="customers-button" href="/#industries"><LocalizedText>{"Explore examples"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
        </header>
        <ReturnScenario/>
      </section>
    </div>
  );
}
