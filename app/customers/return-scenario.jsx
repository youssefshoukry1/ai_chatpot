"use client";

import { LocalizedText, useLandingLanguage } from "../landing-language";
import { useInView } from "framer-motion";
import { FileText, MessageSquare, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";

export default function ReturnScenario() {
  const { t } = useLandingLanguage();
  const card = useRef(null);
  const visible = useInView(card, { once: true, amount: 0.3 });
  const [replay, setReplay] = useState(0);

  return (
    <figure className="customers-scenario" ref={card}>
      <figcaption className="customers-scenario-header">
        <MessageSquare size={18} aria-hidden="true"/>
        <span><LocalizedText>{"Sample store scenario"}</LocalizedText></span>
        <button type="button" onClick={() => setReplay(run => run + 1)} aria-label={t("Replay scenario")} title={t("Replay scenario")}>
          <RotateCcw size={16} aria-hidden="true"/>
        </button>
      </figcaption>
      <div className="customers-scenario-flow" data-play={visible || replay > 0} key={replay}>
        <blockquote className="customers-scenario-question">
          <strong><LocalizedText>{"Shopper"}</LocalizedText></strong>
          <p><LocalizedText>{"Can I return just the cleanser from my skincare set?"}</LocalizedText></p>
        </blockquote>
        <div className="customers-scenario-policy">
          <FileText size={17} aria-hidden="true"/>
          <p><LocalizedText>{"Store policy"}</LocalizedText> <mark><LocalizedText>{"Sets must be returned together, unopened."}</LocalizedText></mark></p>
        </div>
        <blockquote className="customers-scenario-reply">
          <strong>Shopreply</strong>
          <p><LocalizedText>{"The store only accepts the complete unopened set. If the cleanser arrived damaged, contact the team so they can review it separately."}</LocalizedText></p>
        </blockquote>
      </div>
    </figure>
  );
}
