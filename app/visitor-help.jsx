"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ChevronRight, CreditCard, Grid2X2, Layers, Mail, MessageSquare, Play, X } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import s from "./visitor-help.module.css";

const icons = [Layers, Grid2X2, CreditCard, Play, Mail];

export default function VisitorHelp() {
  const path = usePathname();
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(null);
  const toggle = useRef(null);
  const close = useRef(null);
  const log = useRef(null);

  useEffect(() => {
    if (path === "/demo") return;
    const demo = document.querySelector(".workflow-showcase, #demo");
    const footer = document.querySelector("footer.hwf-root");
    function update() {
      const rect = demo?.getBoundingClientRect();
      const preview = document.getElementById("site-preview")?.getBoundingClientRect();
      const overlapsChat = preview && preview.top < window.innerHeight && preview.bottom > window.innerHeight - 100;
      const footerVisible = footer && footer.getBoundingClientRect().top < window.innerHeight;
      const show = !footerVisible && !overlapsChat && (!rect || rect.bottom <= 0 || rect.top >= window.innerHeight);
      setVisible(show);
      if (!show) setOpen(false);
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  useEffect(() => {
    if (open) close.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (open && log.current) {
      const body = log.current;
      body.scrollTop = 0;
      if (topic !== null) body.querySelector("a")?.focus({ preventScroll: true });
    }
  }, [topic, open, german]);

  if (!visible || path === "/demo") return null;
  const topics = [
    [t("How does Shopreply work?", "Wie funktioniert Shopreply?"),
      t("The planned assistant would use your store policies to answer routine questions and leave exceptions to your team.", "Der geplante Assistent soll häufige Fragen anhand deiner Shop-Richtlinien beantworten und Sonderfälle deinem Team überlassen."),
      t("View setup steps", "Einrichtung ansehen"), "/#getting-started"],
    [t("Which platforms are planned?", "Welche Plattformen sind geplant?"),
      t("Shopify and WooCommerce are planned. You can register interest in a platform without connecting your store.", "Shopify und WooCommerce sind geplant. Du kannst dein Interesse anmelden, ohne deinen Shop zu verbinden."),
      t("See integrations", "Integrationen ansehen"), "/#integrations"],
    [t("How much does it cost?", "Was kostet Shopreply?"),
      t("You can compare monthly and yearly estimates. Prices and features may change before launch.", "Vergleiche die vorläufigen Monats- und Jahrespreise. Preise und Funktionen können sich bis zum Start ändern."),
      t("Compare plans", "Tarife vergleichen"), "/pricing"],
    [t("Can I try it first?", "Kann ich es ausprobieren?"),
      t("Yes. Ask a sample store about shipping, returns, or damaged items. You don’t need an account or store connection.", "Ja. Frag den Beispielshop nach Versand, Rückgaben oder beschädigten Artikeln. Du brauchst weder ein Konto noch eine Shop-Verbindung."),
      t("Try the demo", "Demo testen"), "/demo"],
    [t("How do I get early access?", "Wie bekomme ich frühen Zugang?"),
      t("Join the waitlist with your email. This registers your interest without guaranteeing a beta invitation.", "Trag dich mit deiner E-Mail in die Warteliste ein. Eine Einladung zur Beta ist damit nicht garantiert."),
      t("Join the waitlist", "Zur Warteliste"), "#waitlist"],
  ];
  const selected = topics[topic];
  const dismiss = () => {
    setOpen(false);
    requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }));
  };
  const label = t("Need help?", "Brauchst du Hilfe?");
  return (
    <aside className={s.widget} lang={german ? "de" : "en"} onKeyDown={e => {
      if (open && e.key === "Escape") dismiss();
    }}>
      {open && <div className={s.panel} id="visitor-help" role="dialog" aria-label={label}>
        <div className={s.head} data-chat={!!selected}>
          <span><MessageSquare size={19}/></span> Shopreply
          <button ref={close} aria-label={t("Close", "Schließen")} onClick={dismiss}><X size={20}/></button>
        </div>
        <div ref={log} className={s.body}>
          <div key={topic ?? "menu"} className={selected ? s.thread : s.menu}>
            {selected ? <>
              <p className={s.question}>{selected[0]}</p>
              <p>{selected[1]}<Link href={selected[3]} onClick={dismiss}>{selected[2]} <ArrowUpRight size={15}/></Link></p>
              <button className={s.back} onClick={() => {
                setTopic(null);
                requestAnimationFrame(() => log.current?.querySelectorAll("button")[topic]?.focus({ preventScroll: true }));
              }}><ArrowLeft size={15}/>{t("All questions", "Alle Fragen")}</button>
            </> : <>
              <h2>{t("How can we help?", "Wie können wir helfen?")}</h2>
              <small>{t("Choose a question to get started.", "Wähle eine Frage aus.")}</small>
            </>}
            {topics.map(([q], i) => {
              const Icon = icons[i];
              return topic === i ? null : <button key={i} onClick={() => setTopic(i)}>
                {!selected && <Icon size={17}/>}{q}
                {!selected && <ChevronRight size={15}/>}
              </button>;
            })}
          </div>
        </div>
      </div>}
      <button ref={toggle} className={s.toggle} aria-label={label} aria-expanded={open}
        aria-controls={open ? "visitor-help" : undefined} onClick={() => { setTopic(null); setOpen(!open); }}>
        {!open && <span>{label}</span>}
        {open ? <X size={23}/> : <MessageSquare size={23}/>}
      </button>
    </aside>
  );
}
