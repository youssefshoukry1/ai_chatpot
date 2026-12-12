"use client";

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
        <p className="policy-example-kicker">Live interactive demo</p>
        <h2 id="policy-example-heading">See how Shopreply answers</h2>
        <p className="policy-example-intro">Try two requests against the same sample return policy.</p>
        <div className="policy-example-options" role="group" aria-label="Time since delivery">
          {examples.map(({ days }) => (
            <button key={days} type="button" aria-pressed={selectedDays === days} onClick={() => {
              if (selectedDays === days) return;
              setSelectedDays(days);
              setHasChanged(true);
            }}>
              {days} days after delivery
            </button>
          ))}
        </div>
        <div className="policy-example-cards" ref={cardsRef} data-entered={hasEntered}>
          <div className="policy-example-rule">
            <div className="policy-example-header">
              <FileText size={17} aria-hidden="true"/>
              <h3>Store policy</h3>
            </div>
            <div className="policy-example-rule-body">
              <strong>Returns &amp; exchanges</strong>
              <p>Unused items can be returned within <mark key={selectedDays} data-highlight={hasChanged}>30 days of delivery.</mark></p>
              <p>To request a return, reply to your order confirmation.</p>
            </div>
          </div>
          <div className="policy-example-chat">
            <div className="policy-example-header">
              <MessageSquare size={17} aria-hidden="true"/>
              <h3>Shopreply conversation</h3>
              <span className="policy-example-status">Shopreply demo</span>
            </div>
            <div className="policy-example-threads" aria-live="polite">
              {examples.map(({ days, question, reply }) => {
                const active = selectedDays === days;
                return (
                  <div key={days} className="policy-example-thread" aria-hidden={!active} data-reveal={active && hasChanged}>
                    <div className="policy-example-question">
                      <p>{question}</p>
                      <span className="policy-example-avatar"><UserRound size={15} aria-hidden="true"/></span>
                    </div>
                    <div className="policy-example-reply">
                      <span className="policy-example-avatar"><Bot size={16} aria-hidden="true"/></span>
                      <div className="policy-example-bubble">
                        <p>{reply}</p>
                        <span className="policy-example-grounded"><Check size={12} aria-hidden="true"/>Grounded answer</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="policy-example-connector" aria-hidden="true">
            <span><LockKeyhole size={12}/>Grounded in policy</span>
            <i/>
          </div>
        </div>
        <a className="policy-example-cta" href="#demo">Try the live demo <ArrowRight size={16} aria-hidden="true"/></a>
      </div>
    </section>
  );
}
