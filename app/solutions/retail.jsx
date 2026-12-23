"use client";

import { SolutionHero, QuestionExplorer } from "./solution-showcase";
import SolutionSections from "./solution-sections";
import FAQ from "../faq";
import { useLandingLanguage } from "../landing-language";
import { retail } from "./retail-data";
import { industries } from "./store-links";


export default function Retail({ slug }) {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const { label, de } = industries.find(item => item.slug === slug);
  const name = t(label, de);
  const { title, intro, example, topics, faq } = retail[slug][german ? "de" : "en"];
  const questions = [
    { id: "specific", question: faq[0], answer: faq[1] },
    { id: "sources", question: t("Which pages should I prepare?", "Welche Seiten sollte ich vorbereiten?"),
      answer: t("Start with these sources", "Beginne mit diesen Quellen") + ": " + topics.map(row => row[3]).join(", ") + "." },
    { id: "preview", question: t("Can I try this with my own products?", "Kann ich eigene Produkte ausprobieren?"),
      answer: t("Paste a public product page into the homepage preview. It shows up to three questions and answers when the page contains enough information. It cannot change orders.", "Gib auf der Startseite eine öffentliche Produktseite ein. Bei ausreichend Informationen erscheinen bis zu drei Fragen mit Antworten. Bestellungen lassen sich damit nicht ändern.") },
  ];
  return <>
    <SolutionHero slug={slug} title={title} intro={intro} example={example}/>
    <QuestionExplorer title={t("What shoppers ask","Was Kunden fragen")} topics={topics}/>
    <SolutionSections slug={slug}/>
    <FAQ items={questions} defaultOpenId="specific" subtitle={name}/>
  </>;
}
