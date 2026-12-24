"use client";

import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowRight, BookOpen, FileText, ListChecks, Info, Globe, MessageSquare, Ruler, Shirt, Repeat2, Scissors } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { publicPageUrl } from "../public-page-url";
import SitePreview from "../site-preview";
import { knowledge } from "./knowledge";
import { questions, replies } from "./customer-questions";
import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import s from "./extras.module.css";

const icons = [BookOpen, FileText, Info, ListChecks];
const fashionIcons = [Ruler, Shirt, Repeat2, Scissors];

export default function SolutionsLayout({ children }) {
  const path = usePathname();
  const slug = path.split("/").filter(Boolean).at(-1);
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const topics = (knowledge[slug] ?? knowledge["customer-service"])[german ? 1 : 0];
  const rows = [
    [topics[3], topics[4]],
    [t("Published deadlines", "Veröffentlichte Fristen"), t("Allow an extension", "Frist verlängern")],
    [t("Standard requirements", "Übliche Voraussetzungen"), t("Make an exception", "Ausnahme zulassen")],
    [t("How to request help", "So erhältst du Hilfe"), t("Review a specific case", "Einzelfall prüfen")]
  ];

  return <>
    {children}
    <section className={s.wrap} id="assistant-knowledge">
      <div className={s.knowledge}>
      <div>
      <h2>{t("What your assistant can learn", "Was dein Assistent lernen kann")}</h2>
      <p>{t("Your assistant could use the information you already publish to answer customer questions.", "Dein Assistent könnte Kundenfragen mit Informationen beantworten, die du bereits veröffentlicht hast.")}</p>
      </div>
      <motion.div className={s.map} initial="idle" whileInView="shown" viewport={{ once:true, amount:0.5 }}>
        <ul>{(slug === "fashion" ? fashionIcons : icons).map((Icon,i) =>
          <li key={i}><Icon size={19} aria-hidden="true"/>{topics[i]}</li>)}</ul>
        <svg className={s.paths} viewBox="0 0 160 240" preserveAspectRatio="none" aria-hidden="true">
          {[30,90,150,210].map((y,i) => {
            const d = "M0 "+y+" C88 "+y+" 72 120 160 120";
            return <g key={y}>
              <path d={d} stroke="#dedede"/>
              <motion.path d={d} stroke="#555" variants={{idle:{pathLength:0},shown:{pathLength:1}}}
                transition={{duration:.85, delay:i*.14, ease:"easeInOut"}}/>
            </g>;
          })}
        </svg>
        <div className={s.hub}><MessageSquare aria-hidden="true" size={30} strokeWidth={2.5}/><strong>Shopreply</strong></div>
      </motion.div>
      </div>
    </section>
    <section className={s.dark}>
      <div className={s.wrap}>
        <h2>{t("What stays in your hands", "Was du selbst entscheidest")}</h2>
        <table className={s.table}>
          <thead><tr><th scope="col">{t("Shopreply could explain", "Shopreply könnte erklären")}</th>
            <th scope="col">{t("Your team decides", "Dein Team entscheidet")}</th></tr></thead>
          <tbody>{rows.map(([topic,action]) => <tr key={topic}><td>{topic}</td><td>{action}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
    <CustomerQuestions key={slug} slug={slug} topics={topics} german={german} t={t}/>
    <WebsiteTrial key={path} t={t}/>
  </>;
}

function CustomerQuestions({ slug, topics, german, t }) {
  const reduced = useReducedMotion();
  const [active, select] = useState(0);
  const id = Object.hasOwn(questions, slug) ? slug : "customer-service";
  const lang = german ? 1 : 0;
  return <section className={s.wrap} id="customer-questions" aria-labelledby="questions-title">
    <h2 id="questions-title">{t("See what customers actually ask", "Was Kunden wirklich fragen")}</h2>
    <p>{t("Choose a question to see a sample reply. These examples use fictional policies.", "Wähle eine Frage für eine Beispielantwort. Die Beispiele beruhen auf fiktiven Vorgaben.")}</p>
    <div className={s.explorer}>
    <div className={s.questions}>
      {questions[id].map((pair,i) => <button key={i} type="button" aria-pressed={i===active}
        aria-controls="sample-answer" onClick={()=>select(i)}>
        {i===active && <motion.span aria-hidden="true" className={s.selection}
          layoutId="question-highlight" transition={reduced ? {duration:0} : {type:"spring", stiffness:340, damping:34}}/>}
        <MessageCircle size={19} aria-hidden="true"/>
        <span>{pair[lang]}</span>
      </button>)}
    </div>
    <div id="sample-answer" aria-live="polite" aria-atomic="true" className={s.answer}>
      <motion.div key={active} initial={reduced ? false : {opacity:0,y:10}}
        animate={{opacity:1,y:0}} transition={{duration:reduced ? 0 : .3}}>
      <div className={s.replyHeader}><strong>{t("Sample reply","Beispielantwort")}</strong>
        <span><BookOpen size={16}/>{topics[active]}</span>
      </div>
      <p>{replies[id][active][lang]}</p>
      </motion.div>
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
