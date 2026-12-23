"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowDown, BookOpen, MessageSquare, ChevronRight } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import StoreIllustration from "../store-illustration";
import { industries, storeSolutions, customerService } from "./store-links";
import s from "./solution-showcase.module.css";

const products = {
  fashion: ["ink", "Cropped jacket", "Kurzjacke"],
  beauty: ["slate", "Travel serum", "Reiseserum"],
  electronics: ["electronics", "Gaming headset", "Gaming-Headset"],
  home: ["lavender", "Sofa delivery", "Sofalieferung"],
};

export function SolutionHero({ slug, title, intro, example, demoQuestion }) {
  const { german } = useLandingLanguage();
  const product = products[slug];
  const { Icon, label, de } = [...industries, ...storeSolutions, customerService].find(item => item.href.endsWith("/" + slug));
  const name = german ? de : label;
  return <section className={s.hero}>
    <div className={s.layout}>
      <div className={s.copy}>
        <Link className={s.crumb} href={product ? "/#industries" : "/solutions/use-cases"}>
          {product ? (german ? "Branchen" : "Industries") : (german ? "Lösungen" : "Solutions")} <ChevronRight size={14}/> <b>{name}</b>
        </Link>
        <h1>{title}</h1>
        <p>{intro}</p>
        <div className={s.actions}>
          {product ? <a href="#shopper-topics">{german ? "Beispiele ansehen" : "Explore examples"} <ArrowDown size={17}/></a>
            : <Link href={demoQuestion ? { pathname: "/demo", query: { question: demoQuestion } } : "/demo"}>{german ? "Shop-Demo testen" : "Try the store demo"} <ArrowRight size={17}/></Link>}
          <a href="#waitlist">{german ? "Frühzugang sichern" : "Get early access"} <ArrowRight size={16}/></a>
        </div>
      </div>
      <figure className={s.sample}>
        <figcaption>
          {product ? <StoreIllustration tone={product[0]}/> : <Icon size={38} strokeWidth={1.4}/>}
          <div><small>{german ? "Beispielshop" : "Sample store"}</small>
          <strong>{product ? product[german ? 2 : 1] : name}</strong></div>
        </figcaption>
        <div className={s.chat}>
          <p>{example[0]}</p>
          <strong><MessageSquare size={17}/>Shopreply</strong>
          <p>{example[1]}</p>
        </div>
      </figure>
    </div>
  </section>;
}

export function QuestionExplorer({ title, topics }) {
  const { german } = useLandingLanguage();
  const [index, select] = useState(0);
  const [, question, answer, source] = topics[index];
  return <section id="shopper-topics" className={s.explorer}>
    <h2>{title}</h2>
    <div className={s.choices}>
      {topics.map(([label], i) => <button key={label} type="button" aria-pressed={i === index}
        aria-controls="shopper-example" onClick={() => select(i)}>{label}</button>)}
    </div>
    <div id="shopper-example" aria-live="polite" aria-atomic="true">
      <div className={s.answer} key={index}>
        <div><small>{german ? "Kundenfrage" : "Shopper question"}</small><h3>“{question}”</h3></div>
        <div><strong><MessageSquare size={18}/>Shopreply</strong><p>{answer}</p>
          <span><BookOpen size={16}/>{german ? "Beispielquelle" : "Sample source"} · {source}</span>
        </div>
      </div>
    </div>
  </section>;
}
