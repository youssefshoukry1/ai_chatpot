"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Globe } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { publicPageUrl } from "../public-page-url";
import SitePreview from "../site-preview";
import { knowledge } from "./knowledge";
import Comparison from "./comparison";
import DemoPrivacy from "./demo-privacy";
import { questions, replies } from "./customer-questions";
import s from "./extras.module.css";


export default function SolutionExtras() {
  const path = usePathname();
  const slug = path.split("/").filter(Boolean).at(-1);
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const id = Object.hasOwn(questions, slug) && Object.hasOwn(knowledge, slug) ? slug : "customer-service";
  const lang = german ? 1 : 0;
  const topics = knowledge[id][lang];


  return <>
    <KnowledgeGallery key={slug} id={id} lang={lang} topics={topics} t={t}/>
    <Comparison topics={topics} t={t}/>
    <DemoPrivacy t={t}/>
    <WebsiteTrial key={path} t={t}/>
  </>;
}

const photos = new Set(["fashion","home","electronics","beauty","shipping","returns","damaged-items"]);

function KnowledgeGallery({ id, lang, topics, t }) {
  const [index, setIndex] = useState(0);
  const start = useRef(null);
  const count = questions[id].length;
  const move = delta => setIndex(current => (current + delta + count) % count);
  const photo = photos.has(id) ? id : "customer-service";

  function swipe(event) {
    const point = start.current;
    start.current = null;
    if (!point) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - point.clientX;
    if (Math.abs(dx) > Math.max(50, Math.abs(touch.clientY - point.clientY))) move(dx < 0 ? 1 : -1);
  }

  return <section className={s.wrap} id="assistant-knowledge" aria-labelledby="knowledge-title">
    <div className={s.gallery}
      onTouchStart={event => { start.current = event.touches.length === 1 ? event.touches[0] : null; }}
      onTouchEnd={swipe} onTouchCancel={() => { start.current = null; }}>
      <div className={s.cover}>
        <Image src={`/industry-photos/${photo}.jpg`} alt="" width={480} height={480} unoptimized/>
        <h2 id="knowledge-title">{t("What your assistant can learn", "Was dein Assistent lernen kann")}</h2>
      </div>
      <div className={s.reader}>
        <div className={s.caption}>{t("Fictional example","Fiktives Beispiel")} <span>0{index+1} / 0{count}</span></div>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.slide} key={index}>
            <h3>{topics[index]}</h3>
            <blockquote>{questions[id][index][lang]}</blockquote>
            <p>{replies[id][index][lang]}</p>
          </div>
        </div>
        <div className={s.controls}>
          <div aria-hidden="true">{questions[id].map((_,i) => <span key={i} data-active={index === i}/>)}</div>
          <button type="button" aria-label={t("Previous example","Vorheriges Beispiel")} onClick={()=>move(-1)}><ArrowLeft size={20}/></button>
          <button type="button" aria-label={t("Next example","Nächstes Beispiel")} onClick={()=>move(1)}><ArrowRight size={20}/></button>
        </div>
      </div>
    </div>
  </section>;
}

function WebsiteTrial({ t }) {
  const [site,setSite] = useState(null);
  const [invalid,setInvalid] = useState(false);
  const input = useRef(null);

  function submit(event) {
    event.preventDefault();
    try {
      const url = publicPageUrl(input.current.value.trim());
      setInvalid(false);
      setSite(previous => ({url, id: (previous?.id ?? 0) + 1}));
    } catch {
      setInvalid(true);
      setSite(null);
      input.current.focus();
    }
  }

  return <section className={s.trial}>
    <div className={s.wrap}>
      <div>
        <h2>{t("Try it with your own website", "Teste es mit deiner Website")}</h2>
        <p>{t("Paste a public page link to preview up to three questions and answers with sources.", "Füge einen öffentlichen Link ein und teste bis zu drei Fragen und Antworten mit Quellen.")}</p>
      </div>
      <div>
        <form className={s.form} onSubmit={submit}>
          <label><Globe size={18} aria-hidden="true"/>
            <input ref={input} required inputMode="url" autoCapitalize="none" spellCheck={false}
              aria-label={t("Public page URL","Öffentliche Seitenadresse")} placeholder={t("yourstore.com","deinshop.de")}
              aria-invalid={invalid} aria-describedby={invalid ? "link-error" : undefined} onChange={()=>setInvalid(false)}/>
          </label>
          <button>{t("Try live Q&A","Live testen")} <ArrowRight size={17}/></button>
        </form>
        {invalid && <p id="link-error" role="alert">{t("Enter a valid website address.","Gib eine gültige Webadresse ein.")}</p>}
        {site && <SitePreview key={site.id} url={site.url} onClose={()=>{setSite(null); input.current.focus();}}/>}
      </div>
    </div>
  </section>;
}
