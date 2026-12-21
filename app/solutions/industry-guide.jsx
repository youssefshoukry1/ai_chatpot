"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, FileText, Headphones, LockKeyhole, ShieldCheck } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import FAQ from "../faq";
import { useState } from "react";
import { IntegrationSection } from "./publishing-integrations";
import s from "./finance.module.css";

export default function IndustryGuide({ id, Icon, name, title, intro, groups, topics, routes, questions, scenario, prompt, options, paths, privacy, resources, integrationText }) {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const [active, select] = useState(0);
  const [, label, question, answer, source] = topics[active];
  const review = routes[active][2] ?? (active >= 4);
  const [path, setPath] = useState(0);

  return <>
    <div className={s.page}>
      <header className={s.intro}>
        <Link href="/solutions/use-cases"><Icon size={17}/>{name}</Link>
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>
      <section className={s.console} id={id + "-topics"} aria-label={t("Request routing preview","Vorschau zur Anfrageverteilung")}>
        <div className={s.queue}>
          <div className={s.top}><ClipboardList size={19}/>{t("Sample requests","Beispielanfragen")}</div>
          {[0,3].map(start => <div key={start}>
            <h2>{groups[start / 3]}</h2>
            {topics.slice(start,start+3).map(([Icon,name],i) =>
              <button key={name} type="button" aria-controls={id + "-result"} aria-pressed={active===start+i} onClick={()=>select(start+i)}>
                <Icon size={17}/>{name}<ArrowRight size={16}/>
              </button>)}
          </div>)}
        </div>
        <div className={s.file} id={id + "-result"} aria-live="polite" aria-atomic="true">
          <div className={s.meta}><span>0{active+1} / 06 · {label}</span><b>{review ? t("Human review","Teamprüfung") : t("Self-service","Selbsthilfe")}</b></div>
          <h2>“{question}”</h2>
          <h3>{t("Suggested response","Antwortvorschlag")}</h3>
          <p>{answer}</p>
          <div className={s.source}><FileText size={16}/>{t("Sample source","Beispielquelle")} · {source}</div>
          <div className={s.route}>
            {review ? <Headphones/> : <ArrowRight/>}
            <div><strong>{routes[active][0]}</strong><p>{routes[active][1]}</p></div>
          </div>
        </div>
      </section>
      <div className={s.caption}><LockKeyhole size={15}/>{t("Fictional cases. No live systems are connected.", "Fiktive Fälle. Keine Live-Systeme verbunden.")}</div>
      <section className={s.case}>
        <div>
          <h2>{scenario}</h2>
          <p>{prompt}</p>
          <div className={s.switch}>
            {options.map((name,i)=>
              <button key={name} type="button" aria-pressed={path===i} onClick={()=>setPath(i)}>{name}</button>)}
          </div>
        </div>
        <ol aria-live="polite">
          {paths[path].map(step=><li key={step}>{step}</li>)}
        </ol>
      </section>
      <aside className={s.privacy}>
        <ShieldCheck size={32}/>
        <div><h2>{t("Keep personal details out of chat", "Vertrauliche Daten schützen")}</h2>
          <p>{privacy}</p>
          <nav>
            <Link href="/#security-privacy">{t("Security & privacy","Datenschutz")}</Link>
            {resources.map(([slug, text]) => <Link key={slug} href={"/solutions/use-cases/" + slug}>{text}</Link>)}
          </nav>
        </div>
        <div className={s.actions}><a href="#waitlist">{t("Get early access","Frühzugang sichern")} →</a><Link href="/demo">{t("Try the store demo","Shop-Demo testen")}</Link></div>
      </aside>
    </div>
    <IntegrationSection id={id + "-tools"} platforms={["zendesk","gmail"]}>
      <div>
        <h2 id={id + "-tools"}>{t("Planned support integrations", "Geplante Serviceanbindungen")}</h2>
        <p>{integrationText}</p>
      </div>
    </IntegrationSection>
    <FAQ items={questions} defaultOpenId={questions[0].id} subtitle={name}/>
  </>;
}
