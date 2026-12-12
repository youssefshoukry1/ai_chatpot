"use client";

import { PackageSearch, RotateCcw, Sparkles, Truck } from "lucide-react";
import InkOrbitHero from "../components/ui/ink-orbit-hero";
import { useLandingLanguage } from "./landing-language";

const demoSteps = [
  { label: "Question", detail: "A shopper asks how long standard shipping takes." },
  { label: "Match", detail: "The assistant matches the question to the store's shipping policy." },
  { label: "Reply", detail: "The assistant shares the delivery window and free shipping threshold." },
];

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
        copyBadge={<><Sparkles size={14} aria-hidden="true"/>{german ? "Kundenservice für Onlineshops" : "Customer support for online stores"}</>}
        titleTop={german ? "Support, der" : "Support that"}
        titleAccent={[german ? "deinen Shop kennt." : "knows your store."]}
        description={german ? "Beantworte Fragen zu Versand, Retouren und Sendungsverfolgung nach deinen Shop-Richtlinien. So bleibt deinem Team mehr Zeit für Anliegen, die persönliche Hilfe brauchen." : "Answer shipping, returns, and tracking questions with your own store policies, so your team can focus on the requests that need a human."}
        primaryCta={german ? "Frühzugang sichern" : "Get Early Access"}
        onPrimary={() => { window.location.hash = "waitlist"; }}
        secondaryCta={german ? "Demo ansehen" : "Watch Demo"}
        demoSteps={demoSteps.map(({ label, detail }) => ({ label: t(label), detail: t(detail) }))}
        proof={null}
        copyProof={
          <nav className="hero-topic-links" aria-label={german ? "Support-Themen" : "Support topics"}>
            {topics.map(({ href, label, de, Icon }) => (
              <a key={href} href={href}><Icon size={16} aria-hidden="true"/>{german ? de : label}</a>
            ))}
          </nav>
        }
        sculptureLabel=""
        sculptureHint={t("Drag to rotate · Click to reforge")}
        sculptureSeed={97}
      />
      <div className="hero-mist" aria-hidden="true"/>
    </div>
  );
}
