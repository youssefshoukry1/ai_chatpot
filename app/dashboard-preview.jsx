"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Bot, CreditCard, Headphones, LayoutDashboard, MessageSquare, FileText } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import { pricingPlans } from "./pricing-plans";
import styles from "./dashboard-preview.module.css";

const tabs = [
  ["shipping", LayoutDashboard, "Overview", "Übersicht"],
  ["handoff", Bot, "Agent Builder", "Assistent erstellen"],
  ["returns", BookOpen, "Knowledge Base", "Wissensdatenbank"],
  ["billing", CreditCard, "Billing", "Abrechnung"],
];

function Overview({ t }) {
  const sources = [[t("Delivery", "Lieferung"), 22], [t("Exchanges", "Umtausch"), 16], [t("Other", "Sonstige"), 10]];
  return <>
    <div className={styles.metrics}>
      {[[t("Requests", "Anfragen"), 48], [t("Answered", "Beantwortet"), 39], [t("For review", "Zur Prüfung"), 9]].map(([label, count]) =>
        <div key={label}><span>{label}</span><strong>{count}</strong></div>
      )}
    </div>
    <div className={styles.box}>
      <h4>{t("Requests by topic", "Anfragen nach Thema")}</h4>
      {sources.map(([name, value]) => <div key={name} className={styles.bar}>
        <span>{name}</span><div><i style={{width: value / 48 * 100 + "%"}}/></div><b>{value}</b>
      </div>)}
    </div>
  </>;
}

function Builder({ t }) {
  const [tone, setTone] = useState(0);
  return <>
    <div className={styles.box}>
      <h4>{t("Assistant settings", "Assistent einrichten")}</h4>
      <div className={styles.row}><span>{t("Agent name", "Name")}</span><b>{t("Store assistant", "Shop-Assistent")}</b></div>
      <div className={styles.row}>
        <span>{t("Tone", "Tonfall")}</span>
        <div className={styles.options}>
          {[t("Friendly", "Freundlich"), t("Formal", "Formell")].map((label, i) =>
            <button type="button" aria-pressed={i === tone} key={i} onClick={() => setTone(i)}>{label}</button>)}
        </div>
      </div>
      <div className={styles.row}><span>{t("Greeting", "Begrüßung")}</span><b>{tone ? t("How may I assist you?", "Wie kann ich Ihnen helfen?") : t("Hi! How can I help?", "Hi! Wie kann ich dir helfen?")}</b></div>
    </div>
    <div className={styles.box}>
      <h4><Headphones size={17}/>{t("Human handoff", "Teamübergabe")}</h4>
      <p>{t("If a shopper reports damage, flag the order number and their message for the support team to review.", "Bei einer Schadensmeldung die Bestellnummer und die Nachricht zur Prüfung ans Supportteam weitergeben.")}</p>
    </div>
  </>;
}

function Knowledge({ t }) {
  const policies = [
    [t("Shipping policy", "Versandrichtlinie"), t("Delivery zones, rates and dispatch times", "Liefergebiete, Kosten und Versandzeiten")],
    [t("Returns and exchanges", "Rückgabe und Umtausch"), t("Eligible items, deadlines and exceptions", "Zulässige Artikel, Fristen und Ausnahmen")],
    [t("Order tracking", "Sendungsverfolgung"), t("Tracking links and missing parcels", "Tracking-Links und fehlende Pakete")],
    [t("Support contacts", "Supportkontakte"), t("Team inbox and opening hours", "Team-Postfach und Öffnungszeiten")],
  ];
  return <div className={styles.box}>
    <h4>{t("Policy library", "Richtlinien")}</h4>
    {policies.map(([name, detail], i) => <div key={name} className={styles.row}>
      <FileText size={17}/><div className={styles.policy}><b>{name}</b><p>{detail}</p></div>
      <small>{i === 3 ? t("Draft", "Entwurf") : t("Published", "Veröffentlicht")}</small>
    </div>)}
  </div>;
}

function Billing({ t }) {
  const [yearly, setYearly] = useState(false);
  const plan = pricingPlans.business;
  const amount = yearly ? plan.yearly : plan.monthly;
  return <>
    <div className={styles.box}>
      <div className={styles.row}><h4>{plan.name}</h4><div className={styles.options}>
        {[t("Monthly", "Monatlich"), t("Yearly", "Jährlich")].map((label, i) =>
          <button type="button" key={i} aria-pressed={yearly === Boolean(i)} onClick={() => setYearly(Boolean(i))}>{label}</button>)}
      </div></div>
      <div className={styles.row}>{t("Proposed price", "Vorläufiger Preis")}<b>${amount} / {yearly ? t("year", "Jahr") : t("month", "Monat")}</b></div>
      <div className={styles.row}>{t("Cost over 12 months", "Kosten für 12 Monate")}<b>${yearly ? amount : amount * 12}</b></div>
    </div>
    <div className={styles.box}>
      <p>{t("Prices may change. This preview doesn’t start a subscription or collect payment.", "Preise können sich ändern. In der Vorschau wird kein Abo abgeschlossen und keine Zahlung ausgelöst.")}</p>
      <a href="/pricing">{t("Compare plans", "Tarife vergleichen")} <ArrowRight size={15}/></a>
    </div>
  </>;
}

const panels = [Overview, Builder, Knowledge, Billing];

export default function DashboardPreview({ store }) {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const [selected, select] = useState(3);
  useEffect(() => {
    function sync() {
      const hash = location.hash.slice(1);
      const index = tabs.findIndex(([id]) => id === hash);
      if (hash === "overview") select(0);
      else if (hash === "order-tracking") select(2);
      else if (index >= 0) select(index);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const Panel = panels[selected];

  return (
    <section id="overview" className={styles.preview} aria-labelledby="dashboard-title">
      <span className={styles.badge}>{t("Interactive preview", "Interaktive Vorschau")}</span>
      <h2 id="dashboard-title">{t("Inside your dashboard", "Ein Blick ins Dashboard")}</h2>
      <p>{t("Explore the planned workspace with sample data. Changes here are for preview only.", "Erkunde das geplante Dashboard mit Beispieldaten. Änderungen gelten nur für diese Vorschau.")}</p>
      <div className={styles.frame} id="order-tracking">
      <div className={styles.shell}>
        <div className={styles.side}>
          <strong><MessageSquare size={20}/>Shopreply</strong>
          <div className={styles.tabs} role="group" aria-label={t("Dashboard preview", "Dashboard-Vorschau")}>
            {tabs.map(([id, Icon, en, de], index) => (
              <button type="button" key={id} id={id} aria-pressed={selected === index} aria-controls="preview-panel" onClick={() => {
                select(index);
                if (tabs.some(([key]) => location.hash === "#" + key) || location.hash === "#order-tracking") {
                  history.replaceState(history.state, "", "#" + id);
                }
              }}><Icon size={17}/>{t(en, de)}</button>
            ))}
          </div>
        </div>
        <div className={styles.main}>
          <div className={styles.top}><b>{store || t("Sample store", "Beispielshop")}</b><small>{t("Sample data", "Beispieldaten")}</small></div>
          <div id="preview-panel" className={styles.body} data-billing={Panel === Billing}>
            <h3>{t(tabs[selected][2], tabs[selected][3])}</h3>
            <Panel t={t}/>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
