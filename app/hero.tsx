"use client";

import { PackageSearch, RotateCcw, Truck } from "lucide-react";
import InkOrbitHero from "../components/ui/ink-orbit-hero";
import { Waitlist } from "./demo";
import { useLandingLanguage } from "./landing-language";

const topics = [
  { href: "#shipping", label: "Shipping", de: "Versand", Icon: Truck },
  { href: "#returns", label: "Returns", de: "Retouren", Icon: RotateCcw },
  { href: "#order-tracking", label: "Order tracking", de: "Sendungsverfolgung", Icon: PackageSearch },
];

export default function Hero() {
  const { german, t } = useLandingLanguage();
  return (
    <div className="shopreply-hero" lang={german ? "de" : "en"}>
      <InkOrbitHero
        theme="dark"
        className="shopreply-open-hero"
        titleTop={german ? "Kundenservice" : "Customer support"}
        titleAccent={[german ? "für deinen Onlineshop." : "for your online store."]}
        description={german ? "Shopreply beantwortet Fragen zu Lieferzeiten, Retouren und Sendungsverfolgung anhand deiner Shop-Richtlinien. Passe in der Live-Demo eine Beispielantwort an und stelle dieselbe Frage erneut, um die Änderung zu testen." : "Shopreply answers questions about delivery times, returns, and order tracking based on your store policies. In the live demo, you can edit a sample answer and ask the same question again to see how the reply changes."}
        primaryCta=""
        secondaryCta=""
        proof={null}
        copyProof={
          <>
          <nav className="hero-topic-links" aria-label={german ? "Support-Themen" : "Support topics"}>
            {topics.map(({ href, label, de, Icon }) => (
              <a key={href} href={href}><Icon size={16} aria-hidden="true"/>{german ? de : label}</a>
            ))}
          </nav>
          <Waitlist inline/>
          <a className="hero-demo-link" href="#demo">{german ? "Live-Demo ausprobieren" : "Try the live demo"}</a>
          </>
        }
        sculptureLabel=""
        sculptureHint={t("Drag to rotate · Click to reforge")}
        sculptureSeed={97}
      />
      <div className="hero-mist" aria-hidden="true"/>
    </div>
  );
}
