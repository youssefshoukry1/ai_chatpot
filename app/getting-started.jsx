"use client";

import { useEffect, useRef, useState } from "react";
import { BookOpen, Check, MessageSquare, SlidersHorizontal, Store } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import styles from "./getting-started.module.css";

export default function GettingStarted({ store }) {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const domain = store || "mystorebrand.myshopify.com";
  const [active, setActive] = useState(0);
  const list = useRef(null);

  useEffect(() => {
    const root = list.current;
    function update() {
      if (getComputedStyle(root).display !== "grid") return;
      const middle = window.innerHeight / 2 + 32;
      const { top, height } = root.getBoundingClientRect();
      const count = root.childElementCount;
      const index = Math.floor((middle - top) / height * count);
      setActive(Math.max(0, Math.min(count - 1, index)));
    }
    const observer = new ResizeObserver(update);
    observer.observe(root);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const steps = [
    {
      title: t("Connect your store", "Shop verbinden"),
      copy: t("Choose your storefront so your assistant knows which shop it represents.", "Wähle den Shop aus, für den dein Assistent antworten soll."),
      icon: Store, label: t("Storefront", "Shop"),
      rows: [[t("Platform", "Plattform"), "Shopify"], [t("Store address", "Shop-Adresse"), domain], [t("Assistant name", "Name des Assistenten"), t("Store assistant", "Shop-Assistent")]],
    },
    {
      title: t("Add your store policies", "Shop-Regeln hinzufügen"),
      copy: t("Describe which products can be gift-wrapped and how shoppers can request it.", "Lege fest, welche Artikel als Geschenk verpackt werden können und wie Kunden die Option auswählen."),
      icon: BookOpen, label: t("Gift wrapping", "Geschenkverpackung"),
      rows: [[t("Eligible items", "Geeignete Artikel"), t("Clothing", "Kleidung")], [t("Gift message", "Grußkarte"), t("Included", "Inklusive")], [t("Where to select", "Auswahl"), t("In the cart", "Im Warenkorb")]],
    },
    {
      title: t("Customize your assistant", "Assistenten anpassen"),
      copy: t("Pick a language and tone, then write the first message shoppers see when they open the chat.", "Wähle Sprache und Ton und schreibe die erste Nachricht, die deine Kunden im Chat sehen."),
      icon: SlidersHorizontal, label: t("Chat settings", "Chat-Einstellungen"),
      rows: [[t("Language", "Sprache"), t("English", "Deutsch")], [t("Tone", "Ton"), t("Friendly", "Freundlich")], [t("Greeting", "Begrüßung"), t("Welcome! What can I help you find?", "Willkommen! Was suchst du heute?")]],
    },
    {
      title: t("Review your chat and go live", "Chat prüfen und veröffentlichen"),
      copy: t("Try a sample question and check that the reply matches your gift options before launch.", "Teste vor dem Start, ob die Antwort zu deinen Geschenkoptionen passt."),
      icon: MessageSquare, label: t("Chat preview", "Chat-Vorschau"),
    },
  ];

  return (
    <section className={styles.section} aria-labelledby="getting-started">
      <h2 id="getting-started">{t("How to get started", "So startest du mit Shopreply")}</h2>
      <p className={styles.intro}>{t("Follow a sample store through the planned chatbot setup.", "So könnte die Einrichtung des Chatbots in einem Beispielshop aussehen.")}</p>
      <ol className={styles.walkthrough} ref={list}>
        {steps.map(({ title, copy, icon: Icon, label, rows }, index) => (
          <li key={index} data-current={active === index}>
            <div className={styles.step}>
              <span>0{index + 1}<b> / 04</b></span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
            <div className={styles.dashboard}>
              <div className={styles.bar}>
                <strong><MessageSquare aria-hidden="true"/>Shopreply</strong>
                <div className={styles.currentStep} aria-hidden="true">
                  <span>0{index + 1} / 04</span>
                  {title}
                </div>
                <small>{t("Sample data", "Beispieldaten")}</small>
              </div>
              <div className={styles.stage}>
                <div className={styles.chat}>
                  <div className={styles.header}>
                    <Icon aria-hidden="true"/>
                    <div><strong>{label}</strong>{index !== 0 && <span>{domain}</span>}</div>
                  </div>
                  {rows ? <dl className={styles.fields}>
                    {rows.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}<Check aria-hidden="true"/></dd></div>)}
                  </dl> : <div className={styles.messages}>
                    <p>{steps[2].rows[2][1]}</p>
                    <p className={styles.shopper}>{t("Can you gift-wrap a sweater and add a note?", "Könnt ihr einen Pullover als Geschenk verpacken und eine Karte beilegen?")}</p>
                    <p>{t("Yes! Choose gift wrapping in your cart and enter your message. We will include it with the sweater.", "Ja! Wähle im Warenkorb die Geschenkverpackung und gib deinen Grußtext ein. Wir legen die Karte zum Pullover.")}</p>
                  </div>}
                </div>
                {!rows && <div className={styles.source}><BookOpen aria-hidden="true"/>{t("Based on your gift options", "Basierend auf deinen Geschenkoptionen")}</div>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
