"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle, X, ArrowRight, ArrowUpRight, MessageSquare, Send } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import s from "./site-preview.module.css";

export default function SitePreview({ url, onClose }) {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const [error, setError] = useState(0);
  const [data, setData] = useState(null);
  const panel = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      panel.current.focus({ preventScroll: true });
      if (window.matchMedia("(max-width: 959px)").matches) {
        panel.current.scrollIntoView({ block: "center" });
      }
      try {
        const response = await fetch("/api/site-preview", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ address: url.href }),
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(42000)]),
        });
        if (!response.ok) setError(response.status);
        else setData(await response.json());
      } catch (err) {
        if (!controller.signal.aborted) setError(err.name === "TimeoutError" ? 503 : 400);
      }
    }, 0);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [url]);

  return <section className={s.preview} id="site-preview" ref={panel} tabIndex={-1}
    aria-label={t("Your website chat", "Chat für deine Website")}>
    <div className={s.header}>
      <span className={s.avatar}><MessageSquare size={20} aria-hidden="true"/></span>
      <div>
        <strong>{data ? new URL(data.source).hostname : url.hostname}</strong>
        <small>Shopreply · Live Q&amp;A</small>
      </div>
      <button onClick={onClose} aria-label={t("Close chat", "Chat schließen")}><X size={19}/></button>
    </div>
    {!data && !error && <div role="status" className={s.loading}>
      <LoaderCircle size={24}/>{t("Reading your page…", "Deine Seite wird gelesen…")}
    </div>}
      {error > 0 && <p role="alert">{error === 503
        ? t("The page took too long to load. Please try again.", "Das Laden der Seite hat zu lange gedauert. Bitte versuche es erneut.")
        : error === 424
        ? t("The page opened, but we couldn’t read its content. Try a text-based page.", "Die Seite wurde geladen, aber ihr Inhalt war nicht lesbar. Versuche eine Seite mit Text.")
        : error === 422
        ? t("We couldn’t verify an answer from this page. Try a product or service page with more details.", "Wir konnten keine Antwort belegen. Versuche eine ausführlichere Produkt- oder Leistungsseite.")
        : t("We couldn’t read this page. Check the link or try another public page.", "Seite nicht lesbar. Prüfe den Link oder versuche eine andere öffentliche Seite.")}</p>}
    {data && <SiteChat data={data} t={t}/>}
  </section>;
}

function SiteChat({ data, t }) {
  const [history, setHistory] = useState([]);
  const [pending, setPending] = useState(null);
  const log = useRef(null);
  const remaining = data.items.filter(item => !history.includes(item));

  useEffect(() => {
    if (!pending) return;
    const timer = setTimeout(() => {
      setHistory(previous => [...previous, pending]);
      setPending(null);
    }, 850);
    return () => clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [history, pending]);

  return <div className={s.chat}>
    <div ref={log} className={s.log} role="log" aria-label={t("Conversation", "Gespräch")} tabIndex={0}>
      {!pending && !history.length && <p className={s.answer}>{t("Hi! I’ve read your page. Which question should we start with?", "Hallo! Ich habe deine Seite gelesen. Mit welcher Frage sollen wir anfangen?")}</p>}
      {[...history, ...(pending ? [pending] : [])].map(item => <div key={item.question}>
        <p className={s.sent} dir="auto" lang={item.lang}>{item.question}</p>
        {item === pending
          ? <div className={s.typing} role="status" aria-label={t("Shopreply is typing", "Shopreply schreibt")}><i/><i/><i/></div>
          : <div className={s.answer}>
              <p dir="auto" lang={item.lang}>{item.answer}</p>
              <a href={item.source} target="_blank" rel="noreferrer">{t("View source", "Quelle ansehen")} <ArrowUpRight size={14}/></a>
            </div>}
      </div>)}
    </div>
    <div className={s.options}>
      {remaining.length ? remaining.map(item =>
        <button key={item.question} lang={item.lang} dir="auto" disabled={!!pending} onClick={() => setPending(item)}>
          {item.question}<Send size={15}/>
        </button>
      ) : <a className={s.create} href="#waitlist">
        {t("Create your AI agent", "Eigenen KI-Agenten erstellen")} <ArrowRight size={16}/>
      </a>}
    </div>
  </div>;
}
