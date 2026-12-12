"use client";

import { LocalizedText } from "./landing-language";
import { ArrowDownLeft, ArrowUpRight, BookOpen, Check, MessagesSquare, ShieldCheck, ShoppingBag, Store, Timer } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Demo from "./demo";
import FAQ from "./faq";
import SectionReveal from "./section-reveal";
import { platformNames } from "./waitlist-platforms";

const integrations = [
  { id: "shopify", Icon: ShoppingBag, description: "Register your interest in connecting a Shopify storefront." },
  { id: "woocommerce", Icon: Store, description: "Register your interest in connecting a WooCommerce store." },
];

const reasons = [
  { title: "Store policy answers", description: "See how replies follow the rules in your sample store policy.", Icon: ShieldCheck },
  { title: "Quick to try", description: "Edit the sample answers and test a shopper question in the demo.", Icon: Timer },
  { title: "Human handoff", description: "See what context your team gets when a request needs a person.", Icon: MessagesSquare },
];

export default function SignupAndIntegrations() {
  const [platform, setPlatform] = useState(null);
  const reasonsRef = useRef(null);
  const reasonsInView = useInView(reasonsRef, { once: true, amount: 0.2 });

  return <>
    <SectionReveal direction="bottom">
    <section className="integration-section" id="integrations" aria-labelledby="integrations-heading">
      <div className="integration-wrap">
        <header className="integration-heading">
          <h2 id="integrations-heading"><LocalizedText>{"Where Shopreply fits in your store"}</LocalizedText></h2>
          <p><LocalizedText>{"Try answers based on your store policies today. Tell us which platform you’d like us to connect next."}</LocalizedText></p>
        </header>
        <div className="integration-grid">
          <article className="integration-card integration-card-ready">
            <span className="integration-icon"><BookOpen size={22} aria-hidden="true"/></span>
            <span className="integration-status"><Check size={13} aria-hidden="true"/> <LocalizedText>{"Available in demo"}</LocalizedText></span>
            <h3><LocalizedText>{"Store policies"}</LocalizedText></h3>
            <p><LocalizedText>{"Customize replies to shipping, returns, and order-tracking questions using your own wording."}</LocalizedText></p>
            <a href="#demo-answers" onClick={() => document.getElementById("demo-answers")?.setAttribute("open", "")}><LocalizedText>{"Edit sample answers"}</LocalizedText> <ArrowUpRight size={15} aria-hidden="true"/></a>
          </article>
          {integrations.map(({ id, Icon, description }) => (
            <article key={id} className="integration-card" data-selected={platform === id}>
              <span className="integration-icon"><Icon size={22} aria-hidden="true"/></span>
              <span className="integration-status"><LocalizedText>{"Proposed integration"}</LocalizedText></span>
              <h3>{platformNames[id]}</h3>
              <p><LocalizedText>{description}</LocalizedText></p>
              <a href="#waitlist" onClick={() => setPlatform(id)}><LocalizedText>{"Register interest"}</LocalizedText> <ArrowDownLeft size={15} aria-hidden="true"/></a>
            </article>
          ))}
        </div>
      </div>
    </section>
    </SectionReveal>
    <SectionReveal direction="left" className="section-reveal-faq"><FAQ/></SectionReveal>
    <section className="why-shopreply" ref={reasonsRef} data-entered={reasonsInView} aria-labelledby="why-shopreply-heading">
      <h2 id="why-shopreply-heading"><LocalizedText>{"Why Shopreply"}</LocalizedText></h2>
      <ul>
        {reasons.map(({ title, description, Icon }) => (
          <li key={title}>
            <Icon size={34} strokeWidth={1.45} aria-hidden="true"/>
            <h3><LocalizedText>{title}</LocalizedText></h3>
            <p><LocalizedText>{description}</LocalizedText></p>
          </li>
        ))}
      </ul>
    </section>
    <SectionReveal direction="bottom" className="section-reveal-signup">
      <Demo waitlist platform={platform} onClearPlatform={() => setPlatform(null)}/>
    </SectionReveal>
  </>;
}
