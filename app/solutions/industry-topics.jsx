"use client";

import { useState } from "react";
import { MessageSquare, BookOpen } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import s from "./publishing.module.css";

export default function IndustryTopics({ id, topics, title, description }) {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const [active, select] = useState(0);
  const [, , question, answer, source] = topics[active];
  return (
    <section className={s.topics} id={id}>
      <div className={s.split}>
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
          <div className={s.choices}>{topics.map(([Icon,label],i) => <button key={label} type="button" aria-pressed={i===active} aria-controls={id + "-example"} onClick={()=>select(i)}><Icon size={18}/>{label}</button>)}</div>
        </div>
        <div className={s.chat} id={id + "-example"} aria-live="polite" aria-atomic="true">
          <strong><MessageSquare size={18}/>{t("Example reply", "Beispielantwort")}</strong>
          <p>{question}</p><p>{answer}</p>
          <small><BookOpen size={16}/>{t("Source", "Quelle")} · {source}</small>
        </div>
      </div>
    </section>
  );
}
