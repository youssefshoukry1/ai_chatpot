"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Bot, Check, ChevronRight, Headphones, Inbox, MessageSquare, Package, RotateCcw, Sparkles, Truck } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import styles from "./dashboard-preview.module.css";

const anchors = ["shipping", "returns", "order-tracking", "handoff"];
const sections = [
  { icon: Bot, label: ["Store assistant", "Shop-Assistent"], title: ["How replies work", "So entstehen Antworten"],
    rows: [["Read the question", "Frage verstehen"], ["Find the policy", "Richtlinie finden"], ["Reply to the shopper", "Kunden antworten"]],
    details: [["Order value", "Bestellwert"], ["Shipping policy", "Versandrichtlinie"], ["Free shipping", "Kostenlos"]],
    source: ["Shipping policy · Delivery times and rates", "Versandrichtlinie · Lieferzeiten und Kosten"],
    question: ["Is shipping free on an $80 order?", "Ist der Versand bei einem Bestellwert von 80 $ kostenlos?"],
    answer: ["Yes. Your order qualifies for free standard shipping because it’s over $75.", "Ja. Ab einem Bestellwert von über 75 $ ist der Standardversand kostenlos."],
    caption: ["Follow a shopper’s question from the first message to a reply based on your shipping policy.", "Sieh, wie aus einer Kundenfrage eine Antwort auf Basis deiner Versandrichtlinie entsteht."] },
  { icon: BookOpen, label: ["Knowledge base", "Wissensdatenbank"], title: ["Store policies", "Shop-Richtlinien"],
    rows: [["Returns & exchanges", "Rückgabe und Umtausch"], ["Shipping rates", "Versandkosten"], ["Order tracking", "Sendungsverfolgung"]],
    details: [["30 days", "30 Tage"], ["Free over $75", "Kostenlos über 75 $"], ["Email link", "Link per E-Mail"]],
    source: ["Returns policy · Eligibility and deadlines", "Retourenrichtlinie · Bedingungen und Fristen"],
    question: ["Can I return a jacket I bought last week?", "Kann ich eine Jacke von letzter Woche zurückgeben?"],
    answer: ["Yes, if it’s unused. You have 30 days from delivery to return it.", "Ja, wenn sie ungetragen ist. Du hast ab Lieferung 30 Tage Zeit für die Rückgabe."],
    caption: ["Check which store policies the assistant uses to answer common questions.", "Prüfe, welche Richtlinien der Assistent für häufige Fragen nutzt."] },
  { icon: Inbox, label: ["Conversations", "Unterhaltungen"], title: ["Recent conversations", "Letzte Unterhaltungen"],
    rows: [["Tracking link", "Tracking-Link"], ["Return window", "Rückgabefrist"], ["Shipping costs", "Versandkosten"]],
    details: [["Just now", "Gerade eben"], ["12 min ago", "Vor 12 Min."], ["24 min ago", "Vor 24 Min."]],
    source: ["Order tracking · Shipping confirmation", "Sendungsverfolgung · Versandbestätigung"],
    question: ["Where can I track my order?", "Wo kann ich meine Bestellung verfolgen?"],
    answer: ["Open the tracking link in your shipping confirmation email to see the latest update.", "Öffne den Tracking-Link in deiner Versandbestätigung für den aktuellen Status."],
    caption: ["Review recent conversations and see exactly what shoppers asked.", "Lies die letzten Unterhaltungen und sieh, was deine Kunden gefragt haben."] },
  { icon: Headphones, label: ["Human handoff", "Teamübergabe"], title: ["Needs your team", "Dein Team ist gefragt"],
    rows: [["Damaged delivery", "Beschädigte Lieferung"], ["Missing item", "Fehlender Artikel"], ["Address change", "Adressänderung"]],
    details: [["Order #4812", "Bestellung #4812"], ["Order #4813", "Bestellung #4813"], ["Order #4814", "Bestellung #4814"]],
    source: ["Damaged items · Contact email support", "Beschädigte Artikel · E-Mail-Support kontaktieren"],
    question: ["My order arrived damaged.", "Meine Bestellung kam beschädigt an."],
    answer: ["I’m sorry about that. Please reply to your order confirmation email so our team can help.", "Das tut mir leid. Bitte antworte auf deine Bestellbestätigung, damit unser Team dir helfen kann."],
    caption: ["For exceptions like damaged items, your team needs the order number, the shopper’s message and the reason for review.", "Bei Sonderfällen wie beschädigter Ware braucht dein Team die Bestellnummer, die Kundennachricht und den Grund für die Prüfung."] },
];

export default function DashboardPreview() {
  const { german } = useLandingLanguage();
  const [selected, select] = useState(0);
  useEffect(() => {
    function selectFromHash() {
      const index = anchors.indexOf(window.location.hash.slice(1));
      if (index >= 0) select(index);
    }
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);
  const view = sections[selected];
  const local = pair => pair[german ? 1 : 0];
  const icons = selected === 0 ? [MessageSquare, BookOpen, Sparkles] : [Package, RotateCcw, Truck];

  function controls(sidebar) {
    return sections.map(({ icon: Icon, label }, index) => (
      <button id={sidebar ? undefined : anchors[index]} key={label[0]} type="button" aria-pressed={selected === index} onClick={() => {
        select(index);
        if (anchors.includes(window.location.hash.slice(1))) window.history.replaceState(window.history.state, "", "#" + anchors[index]);
      }}>
        {sidebar && <Icon size={17} aria-hidden="true"/>}{local(label)}
      </button>
    ));
  }

  return (
    <section id="overview" className={styles.preview} aria-labelledby="dashboard-title">
      <h2 id="dashboard-title">{german ? "Dein Kundenservice an einem Ort." : "Your store’s support in one place."}</h2>
      <p>{german ? "Entdecke, wie Shopreply Fragen, Shop-Richtlinien und dein Team verbindet." : "Explore how Shopreply connects shopper questions, store policies and your team."}</p>
      <div className={styles.tabs}>{controls(false)}</div>
      <div className={styles.stage} data-view={selected}>
        <div className={styles.shell}>
          <div className={styles.sidebar}>
            <strong><MessageSquare size={22} aria-hidden="true"/>Shopreply</strong>
            {controls(true)}
          </div>
          <div className={styles.main}>
            <div className={styles.bar}>
              <b>{german ? "Beispielshop" : "Sample store"}</b>
              <span>{german ? "Vorschau" : "Preview"}</span>
            </div>
            <div key={selected} className={styles.content}>
              <h3>{local(view.title)}</h3>
              <div className={styles.rows}>
                {view.rows.map((row, i) => {
                  const Icon = icons[i];
                  return <div key={row[0]} className={styles.row}>
                    <Icon size={18} aria-hidden="true"/><strong>{local(row)}</strong>
                    <span>{local(view.details[i])}</span>
                    {selected === 0 && i < 2 && <ChevronRight className={styles.arrow} size={16} aria-hidden="true"/>}
                  </div>;
                })}
              </div>
              <div className={styles.summary}>
                <Check size={18} aria-hidden="true"/>
                {german ? "Antwortquelle" : "Reply source"}
                <p>{local(view.source)}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.chat} key={selected}>
          <strong><Sparkles size={18} aria-hidden="true"/>{local(sections[0].label)}</strong>
          <p>{local(view.question)}</p>
          <p>{local(view.answer)}</p>
          <a href="#demo">{german ? "Eigene Frage stellen" : "Ask your own question"}<ArrowRight size={16} aria-hidden="true"/></a>
        </div>
      </div>
      <p aria-live="polite">{local(view.caption)}</p>
    </section>
  );
}
