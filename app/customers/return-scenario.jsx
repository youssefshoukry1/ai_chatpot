"use client";

import { LocalizedText } from "../landing-language";
import { useInView } from "framer-motion";
import { FileText, MessageSquare, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";

export default function ReturnScenario() {
  const card = useRef(null);
  const visible = useInView(card, { once: true, amount: 0.3 });
  const [replay, setReplay] = useState(0);

  return (
    <figure className="customers-scenario" ref={card}>
      <figcaption className="customers-scenario-header">
        <MessageSquare size={18} aria-hidden="true"/>
        <span><LocalizedText>{"Sample store scenario"}</LocalizedText></span>
        <button type="button" onClick={() => setReplay(run => run + 1)} aria-label="Replay the return scenario" title="Replay scenario">
          <RotateCcw size={16} aria-hidden="true"/>
        </button>
      </figcaption>
      <div className="customers-scenario-flow" data-play={visible || replay > 0} key={replay}>
        <blockquote className="customers-scenario-question">
          <strong><LocalizedText>{"Shopper"}</LocalizedText></strong>
          <p><LocalizedText>{"My order arrived 12 days ago. Can I return it?"}</LocalizedText></p>
        </blockquote>
        <div className="customers-scenario-policy">
          <FileText size={17} aria-hidden="true"/>
          <p><LocalizedText>{"Store policy"}</LocalizedText> <mark><LocalizedText>{"Unused items can be returned within 30 days."}</LocalizedText></mark></p>
        </div>
        <blockquote className="customers-scenario-reply">
          <strong>Shopreply</strong>
          <p><LocalizedText>{"Yes, you’re within the return window. If the item is unused, reply to your order confirmation to request a return."}</LocalizedText></p>
        </blockquote>
      </div>
    </figure>
  );
}
