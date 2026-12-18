"use client";

import { BookOpen, CircleCheck, MessageSquare } from "lucide-react";
import { Waitlist } from "./demo";
import { useLandingLanguage } from "./landing-language";

const topics = [
  { href: "#shipping", label: "Shipping", de: "Versand" },
  { href: "#returns", label: "Returns", de: "Retouren" },
  { href: "#order-tracking", label: "Order tracking", de: "Sendungsverfolgung" },
];

function AssistantPreview({ german }: { german: boolean }) {
  return (
    <figure className="hero-conversation">
      <figcaption>
        <MessageSquare size={20} strokeWidth={2.5} aria-hidden="true"/>
        Shopreply
        <span>{german ? "Beispielchat" : "Sample chat"}</span>
      </figcaption>
      <div className="hero-messages">
        <div className="hero-question">
          <small>{german ? "Kundin" : "Shopper"} · 10:24</small>
          <p>{german ? "Kann ich ein ungetragenes Shirt nach zwei Wochen noch zurückgeben?" : "My shirt arrived two weeks ago. Can I still return it if I haven’t worn it?"}</p>
        </div>
        <div className="hero-response">
          <small>Shopreply · 10:24</small>
          <p>{german ? "Ja, du hast ab Lieferung 30 Tage Zeit. Antworte einfach auf deine Bestellbestätigung, um die Rückgabe zu starten." : "Yes, you have 30 days from delivery. Just reply to your order confirmation email to start the return."}</p>
          <div className="hero-policy">
            <BookOpen size={16} aria-hidden="true"/>
            <span>{german ? "Quelle" : "Source"}</span>
            {german ? "Rückgaberichtlinie" : "Returns policy"}
          </div>
        </div>
      </div>
    </figure>
  );
}

export default function Hero() {
  const { german } = useLandingLanguage();
  return (
    <div className="shopreply-hero" lang={german ? "de" : "en"}>
      <section className="shopreply-open-hero ih-root" aria-labelledby="hero-title">
        <div className="ih-shell hero-layout">
          <div className="ih-hero-copy">
            <h1 className="ih-h1" id="hero-title">
              {german ? "Kundenservice" : "Customer support"}{" "}
              <span className="ih-h1-acc">{german ? "für deinen Onlineshop." : "for your online store."}</span>
            </h1>
            <p className="ih-lede">{german ? "Shopreply beantwortet häufige Kundenfragen anhand deiner Shop-Richtlinien und verweist bei Sonderfällen auf dein Team." : "Shopreply answers routine questions using your store policies and directs shoppers to your team for exceptions."}</p>
            <nav className="hero-topic-links" aria-label={german ? "Support-Themen" : "Support topics"}>
              {topics.map(({ href, label, de }) => (
                <a key={href} href={href}><CircleCheck size={18} aria-hidden="true"/>{german ? de : label}</a>
              ))}
            </nav>
            <Waitlist inline/>
          </div>
          <AssistantPreview german={german}/>
        </div>
      </section>
    </div>
  );
}
