"use client";

import Link from "next/link";
import { Headphones, Megaphone, Landmark, Newspaper, Factory, Plane, Sun, GraduationCap, Building2, ArrowRight } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { directory } from "./directory";
import css from "./directory.module.css";

const icons = { teams: [Headphones, Megaphone], industries: [Landmark, Newspaper, Factory, Plane, Sun, GraduationCap, Building2] };

export function SolutionMenu({ close, storeLinks, index = false }) {
  const { german } = useLandingLanguage();
  const lang = german ? "de" : "en";
  return <div className={css.menu}>
    {["teams", "industries"].map(group => <div key={group}>
      <strong>{group === "teams" ? (german ? "Nach Team" : "By team") : (german ? "Nach Branche" : "By industry")}</strong>
      <div className={group === "teams" ? css.teams : css.sectors}>
        {directory[group].map(({ slug, [lang]: [name, purpose] }, i) => {
          const Icon = icons[group][i];
          return <Link href={`/solutions/${group}/${slug}`} key={slug} onClick={close}>
            <Icon aria-hidden="true"/><span>{name}</span>{group === "teams" && <small>{purpose}</small>}
          </Link>;
        })}
      </div>
    </div>)}
    <div className={css.links}>
      <span>{german ? "Anwendungsfälle" : "Use cases"}</span>
      {directory["use-cases"].map(item => <Link key={item.slug} href={"/solutions/use-cases/" + item.slug} onClick={close}>{item[lang][0]}</Link>)}
      {!index && <Link href="/solutions/use-cases" onClick={close}>{german ? "Alle Beispiele" : "All use cases"} <ArrowRight size={15}/></Link>}
    </div>
    <div className={css.links}>
      <span>{german ? "Onlineshops" : "E-commerce"}</span>
      {storeLinks.map(({ label, href }) => <Link key={href} href={href} onClick={close}>{label}</Link>)}
    </div>
  </div>;
}

export function SolutionDetail({ topic, slug }) {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const [name, purpose, question, reply, handoff] = directory[topic].find(item => item.slug === slug)[german ? "de" : "en"];
  return <article className={css.page}>
    <div className={css.hero}>
      <div>
        <Link href="/solutions/use-cases">← {t("All use cases", "Alle Beispiele")}</Link>
        <h1>{name}</h1>
        <p>{purpose}.</p>
        <div className={css.actions}>
          <Link href="/demo">{t("Try the store demo", "Shop-Demo testen")}</Link>
          <Link href="/#waitlist">{t("Get early access", "Frühzugang sichern")} →</Link>
        </div>
      </div>
      <div className={css.chat}>
        <strong>{t("Example conversation", "Beispielgespräch")}</strong>
        <p>{question}</p><p>{reply}</p>
        <strong>{t("Who handles the next step?", "Wer übernimmt den nächsten Schritt?")}</strong>
        <div>{handoff}</div>
      </div>
    </div>
    <p className={css.note}>{t("This fictional example illustrates a possible workflow. The current demo answers sample store questions only and does not perform actions in external systems.", "Dieses fiktive Beispiel zeigt einen möglichen Ablauf. Die aktuelle Demo beantwortet nur Beispielfragen zum Shop und führt keine Aktionen in externen Systemen aus.")}</p>
  </article>;
}

export function DirectoryPage() {
  const { german } = useLandingLanguage();
  return <div className={css.page}><h1>{german ? "Alle Anwendungsfälle" : "All use cases"}</h1>
    <SolutionMenu index storeLinks={["shipping","returns","order-tracking"].map((slug,i) => ({ href: "/solutions/"+slug, label: (german ? ["Versand","Retouren","Sendungsverfolgung"] : ["Shipping","Returns","Order tracking"])[i] }))}/>
  </div>;
}
