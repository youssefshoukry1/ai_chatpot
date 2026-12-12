"use client";

import { LocalizedText } from "./landing-language";
import { ArrowRight, Bot, FileText, Headset, Mail } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { damagedOrderReply, shippingReply } from "./support-replies";

const examples = [
  { id: "policy", title: "Policy answer", question: "How long does shipping take?", status: "Answered from store policy", reply: shippingReply, Icon: FileText },
  { id: "team", title: "Needs your team", question: "My order arrived damaged.", status: "Shopper directed to email support", reply: damagedOrderReply, Icon: Headset },
];

export default function SupportHandoff() {
  const [selected, setSelected] = useState("team");
  const example = examples.find(item => item.id === selected);
  const needsTeam = selected === "team";
  const exampleRef = useRef(null);
  const entered = useInView(exampleRef, { once: true, amount: 0.3 });

  return (
    <section className="support-handoff" aria-labelledby="handoff-heading">
      <div className="wrap handoff-grid">
        <div className="handoff-copy">
          <p className="handoff-kicker"><LocalizedText>{"Human handoff"}</LocalizedText></p>
          <h2 id="handoff-heading"><LocalizedText>{"Know when a shopper needs your team."}</LocalizedText></h2>
          <p><LocalizedText>{"Shopreply answers routine questions using your store policies and shows shoppers how to reach your team when they need personal help."}</LocalizedText></p>
          <a className="primary handoff-cta" href="#waitlist"><LocalizedText>{"Get Early Access"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></a>
        </div>
        <div className="handoff-showcase">
          <div className="handoff-choices" role="group" aria-label="Conversation examples">
            {examples.map(({ id, title, question, status, Icon }) => (
              <button key={id} type="button" className="handoff-choice" aria-pressed={selected === id} aria-controls="handoff-example" onClick={() => setSelected(id)}>
                <span className="handoff-choice-icon"><Icon size={19} aria-hidden="true"/></span>
                <span><strong><LocalizedText>{title}</LocalizedText></strong><small>“<LocalizedText>{question}</LocalizedText>” · <LocalizedText>{status}</LocalizedText></small></span>
                <span className="handoff-indicator" aria-hidden="true"/>
              </button>
            ))}
          </div>
          <div id="handoff-example" className="handoff-example" ref={exampleRef} aria-live="polite">
            <div className="handoff-header">
              <span className="handoff-bot"><Bot size={19} aria-hidden="true"/></span>
              <div><strong><LocalizedText>{"Shopreply Assistant"}</LocalizedText></strong><small><LocalizedText>{example.title}</LocalizedText></small></div>
              <span className="handoff-sample"><LocalizedText>{"Sample conversation"}</LocalizedText></span>
            </div>
            <div className="handoff-conversation">
              <p className="handoff-question">{example.question}</p>
              <div className="handoff-reply">
                <span className="handoff-reply-label" data-support={needsTeam}><LocalizedText>{example.title}</LocalizedText></span>
                <p><LocalizedText>{example.reply}</LocalizedText></p>
              </div>
            </div>
            {needsTeam && (
              <div className="handoff-team-summary" data-entered={entered}>
                <div className="handoff-team-heading"><Headset size={16} aria-hidden="true"/><strong><LocalizedText>{"Support team"}</LocalizedText></strong><span><LocalizedText>{"Sample handoff"}</LocalizedText></span></div>
                <p><strong><LocalizedText>{"Needs human review."}</LocalizedText></strong> <LocalizedText>{"Shopper reports a damaged delivery and was directed to reply to their order confirmation."}</LocalizedText></p>
              </div>
            )}
            <div className="handoff-footer"><Mail size={14} aria-hidden="true"/><LocalizedText>{example.status}</LocalizedText></div>
          </div>
        </div>
      </div>
    </section>
  );
}
