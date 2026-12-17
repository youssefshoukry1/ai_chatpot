"use client";

import { LocalizedText } from "./landing-language";
import { ArrowRight, Bot, Check, Mail, TriangleAlert } from "lucide-react";
import { damagedOrderReply } from "./support-replies";

const example = {
  title: "Needs your team",
  question: "My order arrived damaged.",
  status: "Shopper directed to email support",
  reply: damagedOrderReply,
};

export default function SupportHandoff() {
  return (
    <section className="support-handoff" aria-labelledby="handoff-heading">
      <div className="wrap handoff-grid">
        <div className="handoff-copy">
          <h2 id="handoff-heading"><LocalizedText>{"Know when a shopper needs your team."}</LocalizedText></h2>
          <p><LocalizedText>{"For issues like a damaged delivery, Shopreply asks the shopper to reply to their order confirmation email so your team can help."}</LocalizedText></p>
          <a className="primary handoff-cta" href="#waitlist"><LocalizedText>{"Get Early Access"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></a>
        </div>
        <div className="handoff-showcase">
          <div id="handoff-example" className="handoff-example">
            <div className="handoff-header">
              <span className="handoff-bot"><Bot size={19} aria-hidden="true"/></span>
              <div><strong><LocalizedText>{"Shopreply Assistant"}</LocalizedText></strong><small><LocalizedText>{"Human handoff"}</LocalizedText></small></div>
              <span className="handoff-sample"><LocalizedText>{"Sample conversation"}</LocalizedText></span>
            </div>
            <div className="handoff-conversation">
              <p className="handoff-question"><LocalizedText>{example.question}</LocalizedText></p>
              <small className="handoff-time"><LocalizedText>{"Shopper · Just now"}</LocalizedText></small>
              <div className="handoff-reply">
                <span className="handoff-reply-label"><TriangleAlert size={13} aria-hidden="true"/><LocalizedText>{example.title}</LocalizedText></span>
                <p><LocalizedText>{example.reply}</LocalizedText></p>
              </div>
            </div>
            <svg className="handoff-connector" width="38" height="36" viewBox="0 0 38 36" aria-hidden="true">
              <path d="M5 0v9q0 9 9 9h10q9 0 9 9v9"/>
              <circle cx="33" cy="35" r="2"/>
            </svg>
            <div className="handoff-footer">
              <div className="handoff-order">
                <span><Mail size={18} aria-hidden="true"/></span>
                <LocalizedText>{"Order #4621"}</LocalizedText>
              </div>
              <div className="handoff-routing">
                <strong><LocalizedText>{example.status}</LocalizedText></strong>
                <span><LocalizedText>{"Email routing active"}</LocalizedText></span>
                <small><LocalizedText>{"Escalation triggered automatically"}</LocalizedText></small>
              </div>
              <div className="handoff-status">
                <span><Check size={12} aria-hidden="true"/><LocalizedText>{"Team notified"}</LocalizedText></span>
                <span><Mail size={11} aria-hidden="true"/><LocalizedText>{"Escalated to email"}</LocalizedText></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
