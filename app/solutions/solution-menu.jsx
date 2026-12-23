"use client";

import Link from "next/link";
import { industries, storeSolutions, customerService } from "./store-links";
import { useLandingLanguage } from "../landing-language";
import { directory } from "./directory";
import css from "./directory.module.css";

export function SolutionsMenu({ close }) {
  const { german } = useLandingLanguage();
  return <div className={css.menu}>
    {[[german ? "Nach Anliegen" : "By use case", [customerService, ...storeSolutions]],
      [german ? "Nach Branche" : "By industry", industries]].map(([title, links]) =>
      <div key={title}>
        <strong>{title}</strong>
        {links.map(({ href, Icon, label, de }) =>
          <Link key={href} href={href} onClick={close}><Icon size={18}/>{german ? de : label}</Link>)}
      </div>)}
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
          <Link href={slug === "damaged-items" ? { pathname: "/demo", query: { question } } : "/demo"}>{t("Try the store demo", "Shop-Demo testen")}</Link>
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
    <div className={css.teams}>
      {[customerService, ...storeSolutions].map(({ href, Icon, label, de, hint, deHint }) => (
        <Link key={href} href={href}>
          <Icon aria-hidden="true"/>
          <strong>{german ? de : label}</strong>
          <small>{german ? deHint : hint}</small>
        </Link>
      ))}
    </div>
  </div>;
}
