"use client";

import { useRef, useState } from "react";
import { Check, ChevronRight, CircleHelp, ChartColumn, ExternalLink, House, Layers, MessageSquare, Package, Settings, Store, Tag, Users } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import styles from "./getting-started.module.css";

const steps = [
  {
    title: ["Connect your store", "Shop verbinden"],
    copy: ["Choose your platform and link your storefront to Shopreply.", "Wähle deine Plattform und verbinde deinen Shop mit Shopreply."],
  },
  {
    title: ["Add your store policies", "Richtlinien hinzufügen"],
    copy: ["Set delivery times, shipping costs and return windows for your store.", "Lege Lieferzeiten, Versandkosten und Rückgabefristen fest."],
  },
  {
    title: ["Customize your assistant", "Assistenten anpassen"],
    copy: ["Choose a tone and language for your replies.", "Wähle Ton und Sprache für die Antworten."],
  },
  {
    title: ["Go live", "Live gehen"],
    copy: ["Preview the chat on your storefront, then make it available to shoppers.", "Prüfe die Chat-Vorschau in deinem Shop und schalte den Chat für deine Kunden frei."],
  },
];

const menu = [
  [House, "Overview", "Übersicht"],
  [Store, "Integrations", "Integrationen"],
  [MessageSquare, "Assistant", "Assistent"],
  [Layers, "Policies", "Richtlinien"],
  [ChartColumn, "Analytics", "Analysen"],
  [Settings, "Settings", "Einstellungen"],
  [CircleHelp, "Help", "Hilfe"],
];

function Preview({ active, lang, previewRef, store }) {
  const t = (en, de) => lang ? de : en;
  const showChat = active === 3;
  const page = [1, 3, 2, 2][active];
  const [Icon, en, de] = menu[page];
  const title = active ? steps[active].title[lang] : t("Shopify integration", "Shopify-Integration");
  const values = [
    ["428", "12", "Shopify Basic"],
    [t("3–5 days", "3–5 Tage"), "€4.90", t("30 days", "30 Tage")],
    ["Shopreply", t("Friendly", "Freundlich"), "EN / DE"],
  ][active];
  const labels = [
    [t("Products", "Produkte"), t("Collections", "Kollektionen"), t("Store plan", "Shop-Tarif")],
    [t("Delivery", "Lieferzeit"), t("Shipping", "Versand"), t("Returns", "Retouren")],
    [t("Name", "Name"), t("Tone", "Ton"), t("Languages", "Sprachen")],
  ][active];
  return (
    <div ref={previewRef} className={styles.preview}>
      <div className={styles.side} aria-hidden="true">
        <strong><MessageSquare/>Shopreply</strong>
        {menu.map(([Item, label, translation], i) => (
          <span key={label} data-active={page === i}><Item/>{t(label, translation)}</span>
        ))}
      </div>
      <div className={styles.main}>
        <div className={styles.crumb}>{t(en, de)} <ChevronRight/> <b>{showChat ? t("Chat preview", "Chat-Vorschau") : active ? "Shopreply" : "Shopify"}</b></div>
        <div className={styles.heading}>
          {active ? <Icon/> : <i className={styles.logo}/>}
          <div><strong>{title}</strong>{active ? steps[active].copy[lang] : t("Planned connection for your storefront.", "Geplante Anbindung für deinen Shop.")}</div>
          <span>●　{[t("Preview", "Vorschau"), t("Saved", "Gespeichert"), t("Ready", "Bereit"), t("Preview", "Vorschau")][active]}</span>
        </div>
        {showChat ? (
          <div className={styles.chat}>
            <div className={styles.chatHeader}>
              <MessageSquare/>
              <div><strong>{t("Store assistant", "Shop-Assistent")}</strong>
                <span>{store || "mystorebrand.myshopify.com"}</span>
              </div>
            </div>
            <div className={styles.messages}>
              <span>{t("Hi! How can I help you today?", "Hallo! Wie kann ich dir helfen?")}</span>
              <span className={styles.shopper}>{t("How long do I have to return my shirt?", "Wie lange kann ich mein T-Shirt zurückgeben?")}</span>
              <span>{t("You have 30 days to return it. Would you like the return instructions?", "Du hast 30 Tage Zeit. Soll ich dir erklären, wie die Rückgabe funktioniert?")}</span>
            </div>
          </div>
        ) : <div className={styles.store}>
          <div className={styles.product}/>
          <div>
            <strong>{t("Link Storefront", "Shop verknüpfen")}</strong>
            <span>{store || "mystorebrand.myshopify.com"} <ExternalLink/></span>
            <i className={styles.logo}/> Shopify
          </div>
          <div className={styles.details}>
            <b>{active ? t(en, de) : t("Store details", "Shop-Details")}</b>
            {[Package, Tag, Users].map((Symbol, i) => <div key={i}><Symbol/>{labels[i]}<span>{values[i]}</span></div>)}
          </div>
        </div>}
        <div className={styles.progress}>
          <div><strong>{t("Setup progress", "Fortschritt")}</strong>{active + 1} {t("of 4 completed", "von 4 erledigt")}</div>
          <div className={styles.track}><i style={{width: (active + 1) * 25 + "%"}}/></div>
          {!showChat && steps.map((step, i) => (
            <div className={styles.row} key={step.title[0]} data-done={i <= active}>
              <i>{i <= active && <Check/>}</i>
              <span>{step.title[lang]}</span>
              <small>{i <= active ? t("Completed", "Erledigt") : t("Not started", "Offen")}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GettingStarted({ store }) {
  const { german } = useLandingLanguage();
  const lang = german ? 1 : 0;
  const [active, setActive] = useState(0);
  const previewRef = useRef(null);

  function showStep(index) {
    setActive(index);
    requestAnimationFrame(() => {
      const preview = previewRef.current;
      if (!preview || !getComputedStyle(preview).getPropertyValue("--stacked-preview")) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      preview.scrollIntoView({ block: "nearest", behavior: reduced ? "instant" : "smooth" });
    });
  }
  return (
    <section className={styles.section} aria-labelledby="getting-started">
      <div className={styles.layout}>
        <div className={styles.copy}>
          <h2 id="getting-started">{german ? "So startest du mit Shopreply" : "How to get started"}</h2>
          <p>{german ? "So ist die Einrichtung geplant. Verbinde deinen Shop, lege deine Regeln fest und prüfe den Chat vor dem Start." : "Preview the planned setup, from connecting your storefront to reviewing the chat before launch."}</p>
          <ol className={styles.steps}>
            {steps.map((step, i) => (
              <li key={step.title[0]}>
                <button type="button" aria-pressed={i === active} onClick={() => showStep(i)}>
                  <span>0{i + 1}</span>
                  <span><strong>{step.title[lang]}</strong>{step.copy[lang]}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <Preview active={active} lang={lang} previewRef={previewRef} store={store}/>
      </div>
    </section>
  );
}
