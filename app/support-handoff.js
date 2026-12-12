"use client";

import { ArrowRight, Bot, FileText, Headset, Mail } from "lucide-react";
import { useState } from "react";
import { damagedOrderReply, shippingReply } from "./support-replies";

const examples = [
  { id: "policy", title: "Policy answer", question: "How long does shipping take?", status: "Answered from store policy", reply: shippingReply, Icon: FileText },
  { id: "team", title: "Needs your team", question: "My order arrived damaged.", status: "Shopper directed to email support", reply: damagedOrderReply, Icon: Headset },
];

export default function SupportHandoff() {
  const [selected, setSelected] = useState("team");
  const example = examples.find(item => item.id === selected);
  const needsTeam = selected === "team";

  return (
    <section className="support-handoff" aria-labelledby="handoff-heading">
      <div className="wrap handoff-grid">
        <div className="handoff-copy">
          <p className="handoff-kicker">Human handoff</p>
          <h2 id="handoff-heading">Know when a shopper needs your team.</h2>
          <p>Shopreply answers routine questions using your store policies and shows shoppers how to reach your team when they need personal help.</p>
          <a className="primary handoff-cta" href="#waitlist">Get Early Access <ArrowRight size={16} aria-hidden="true"/></a>
        </div>
        <div className="handoff-showcase">
          <div className="handoff-choices" role="group" aria-label="Conversation examples">
            {examples.map(({ id, title, question, status, Icon }) => (
              <button key={id} type="button" className="handoff-choice" aria-pressed={selected === id} aria-controls="handoff-example" onClick={() => setSelected(id)}>
                <span className="handoff-choice-icon"><Icon size={19} aria-hidden="true"/></span>
                <span><strong>{title}</strong><small>“{question}” · {status}</small></span>
                <span className="handoff-indicator" aria-hidden="true"/>
              </button>
            ))}
          </div>
          <div id="handoff-example" className="handoff-example" aria-live="polite">
            <div className="handoff-header">
              <span className="handoff-bot"><Bot size={19} aria-hidden="true"/></span>
              <div><strong>Shopreply Assistant</strong><small>{example.title}</small></div>
              <span className="handoff-sample">Sample conversation</span>
            </div>
            <div className="handoff-conversation">
              <p className="handoff-question">{example.question}</p>
              <div className="handoff-reply">
                <span className="handoff-reply-label" data-support={needsTeam}>{example.title}</span>
                <p>{example.reply}</p>
              </div>
            </div>
            <div className="handoff-footer"><Mail size={14} aria-hidden="true"/>{example.status}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
