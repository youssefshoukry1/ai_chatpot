"use client";

import { LocalizedText } from "./landing-language";
import { useInView } from "framer-motion";
import { ArrowRight, Bot, Check, FileText, LockKeyhole, MessageSquare, UserRound } from "lucide-react";
import { useRef, useState } from "react";

const examples = [
  {
    days: 12,
    question: "My order arrived 12 days ago. Can I return it?",
    reply: "Yes, you’re within the 30-day return window. If the item is unused, reply to your order confirmation to request a return.",
  },
  {
    days: 35,
    question: "My order arrived 35 days ago. Can I still return it?",
    reply: "The standard 30-day return window has passed. Contact the support team with your order number so they can review your request.",
  },
];

export default function PolicyExample() {
  const [selectedDays, setSelectedDays] = useState(35);
  const [hasChanged, setHasChanged] = useState(false);
  const cardsRef = useRef(null);
  const hasEntered = useInView(cardsRef, { once: true, amount: "some" });

  return (
    <section className="policy-example" aria-labelledby="policy-example-heading">
      <div className="policy-example-wrap">
        <p className="policy-example-kicker"><LocalizedText>{"Live interactive demo"}</LocalizedText></p>
        <h2 id="policy-example-heading"><LocalizedText>{"See how Shopreply answers"}</LocalizedText></h2>
        <p className="policy-example-intro"><LocalizedText>{"Try two requests against the same sample return policy."}</LocalizedText></p>
        <div className="policy-example-options" role="group" aria-label="Time since delivery">
          {examples.map(({ days }) => (
            <button key={days} type="button" aria-pressed={selectedDays === days} onClick={() => {
              if (selectedDays === days) return;
              setSelectedDays(days);
              setHasChanged(true);
            }}>
              {days} <LocalizedText>{"days after delivery"}</LocalizedText>
            </button>
          ))}
        </div>
        <div className="policy-example-cards" ref={cardsRef} data-entered={hasEntered}>
          <div className="policy-example-rule">
            <div className="policy-example-header">
              <FileText size={17} aria-hidden="true"/>
              <h3><LocalizedText>{"Store policy"}</LocalizedText></h3>
            </div>
            <div className="policy-example-rule-body">
              <strong><LocalizedText>{"Returns & exchanges"}</LocalizedText></strong>
              <p><LocalizedText>{"Unused items can be returned within"}</LocalizedText> <mark key={selectedDays} data-highlight={hasChanged}><LocalizedText>{"30 days of delivery."}</LocalizedText></mark></p>
              <p><LocalizedText>{"To request a return, reply to your order confirmation."}</LocalizedText></p>
            </div>
          </div>
          <div className="policy-example-chat">
            <div className="policy-example-header">
              <MessageSquare size={17} aria-hidden="true"/>
              <h3><LocalizedText>{"Shopreply conversation"}</LocalizedText></h3>
              <span className="policy-example-status"><LocalizedText>{"Shopreply demo"}</LocalizedText></span>
            </div>
            <div className="policy-example-threads" aria-live="polite">
              {examples.map(({ days, question, reply }) => {
                const active = selectedDays === days;
                return (
                  <div key={days} className="policy-example-thread" aria-hidden={!active} data-reveal={active && hasChanged}>
                    <div className="policy-example-question">
                      <p><LocalizedText>{question}</LocalizedText></p>
                      <span className="policy-example-avatar"><UserRound size={15} aria-hidden="true"/></span>
                    </div>
                    <div className="policy-example-reply">
                      <span className="policy-example-avatar"><Bot size={16} aria-hidden="true"/></span>
                      <div className="policy-example-bubble">
                        <p><LocalizedText>{reply}</LocalizedText></p>
                        <span className="policy-example-grounded"><Check size={12} aria-hidden="true"/><LocalizedText>{"Grounded answer"}</LocalizedText></span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="policy-example-connector" key={selectedDays} data-trace={hasChanged} aria-hidden="true">
            <span><LockKeyhole size={12}/><LocalizedText>{"Grounded in policy"}</LocalizedText></span>
            <i/>
          </div>
        </div>
        <a className="policy-example-cta" href="#demo"><LocalizedText>{"Try the live demo"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></a>
      </div>
    </section>
  );
}
