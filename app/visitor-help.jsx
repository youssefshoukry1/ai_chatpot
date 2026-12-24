"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUp, ArrowUpRight, ChevronRight, CreditCard, Grid2X2, Layers, Mail, MessageSquare, Play, X } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import s from "./visitor-help.module.css";

const icons = [Layers, Grid2X2, CreditCard, Play, Mail];
const suggestions = [2, 0, 3, 1, 4];
const patterns = [
  /how does|work|funktioniert|what is|was ist|assistant|assistent/i,
  /shopify|woocommerce|platform|plattform|integrat|connect|anbind/i,
  /pric|cost|plan\b|preis|kost|tarif|billing|how much/i,
  /demo|try|test|ausprobieren/i,
  /access|waitlist|beta|signup|sign up|zugang|warteliste|anmeld/i,
];

export default function VisitorHelp() {
  const path = usePathname();
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(null);
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [paused, setPaused] = useState(false);
  const [asked, setAsked] = useState("");
  const toggle = useRef(null);
  const close = useRef(null);
  const log = useRef(null);

  useEffect(() => {
    if (!visible || open || paused || draft || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % suggestions.length), 4500);
    return () => clearInterval(timer);
  }, [visible, open, paused, draft]);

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
    [t("What would Shopreply cost my team?", "Was kostet Shopreply für mein Team?"),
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
  const suggested = suggestions[index];
  function ask(event) {
    event.preventDefault();
    const question = draft.trim();
    const exact = topics.findIndex(([title]) => title === question);
    const specific = patterns.findIndex((pattern, i) => i > 0 && pattern.test(question));
    const match = exact >= 0 ? exact : specific >= 0 ? specific : patterns[0].test(question) ? 0 : -1;
    setTopic(!question ? suggested : match < 0 ? null : match);
    setAsked(question);
    setDraft("");
    setPaused(false);
    setOpen(true);
  }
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
              <p className={s.question}>{asked || selected[0]}</p>
              <p>{selected[1]}<Link href={selected[3]} onClick={dismiss}>{selected[2]} <ArrowUpRight size={15}/></Link></p>
              <button className={s.back} onClick={() => {
                setTopic(null);
                setAsked("");
                requestAnimationFrame(() => log.current?.querySelectorAll("button")[topic]?.focus({ preventScroll: true }));
              }}><ArrowLeft size={15}/>{t("All questions", "Alle Fragen")}</button>
            </> : <>
              <h2>{t("How can we help?", "Wie können wir helfen?")}</h2>
              <small>{asked ? t("I don’t have an exact answer. Choose a topic below.", "Dazu habe ich keine genaue Antwort. Wähle ein Thema aus.") : t("Choose a question to get started.", "Wähle eine Frage aus.")}</small>
            </>}
            {topics.map(([q], i) => {
              const Icon = icons[i];
              return topic === i ? null : <button key={i} onClick={() => { setAsked(""); setTopic(i); }}>
                {!selected && <Icon size={17}/>}{q}
                {!selected && <ChevronRight size={15}/>}
              </button>;
            })}
          </div>
        </div>
      </div>}
      {!open && <form className={s.launcher} onSubmit={ask} aria-label={label}
        onFocus={()=>setPaused(true)} onBlur={()=>setPaused(false)}
        onMouseEnter={()=>setPaused(true)} onMouseLeave={e=>setPaused(e.currentTarget.contains(document.activeElement))}>
        <label>
          <input value={draft} onChange={e=>setDraft(e.target.value)}
            aria-label={t("Ask about Shopreply","Frage zu Shopreply stellen")} maxLength={240}/>
          {!draft && <span key={index} aria-hidden="true">{topics[suggested][0]}</span>}
        </label>
        <button ref={toggle} type="submit" aria-label={draft.trim() ? t("Send question","Frage senden") : topics[suggested][0]}>
          <ArrowUp size={19} strokeWidth={2.4}/>
        </button>
      </form>}
    </aside>
  );
}
