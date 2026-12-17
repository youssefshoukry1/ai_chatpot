"use client";

import { LocalizedText } from "./landing-language";
import { MessagesSquare, ShieldCheck, Timer } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Demo from "./demo";
import FAQ from "./faq";
import IntegrationMap from "./integration-map";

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
    <IntegrationMap onRegister={setPlatform}/>
    <div className="section-reveal-faq"><FAQ/></div>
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
    <div className="section-reveal-signup">
      <Demo waitlist platform={platform} onClearPlatform={() => setPlatform(null)}/>
    </div>
  </>;
}
