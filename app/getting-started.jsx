"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check, Globe, MessageSquare, MousePointer2, RotateCcw, Sparkles, Store, Truck } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import styles from "./getting-started.module.css";

const steps = [
  {
    title: ["Connect your store", "Shop verbinden"],
    copy: ["Choose your platform and link your storefront to Shopreply.", "Wähle deine Plattform und verbinde deinen Shop mit Shopreply."],
    Art: Connection,
  },
  {
    title: ["Add your store policies", "Richtlinien hinzufügen"],
    copy: ["Set delivery times, shipping costs and return windows for your store.", "Lege Lieferzeiten, Versandkosten und Rückgabefristen fest."],
    Art: Policies,
  },
  {
    title: ["Customize your assistant", "Assistenten anpassen"],
    copy: ["Try a shopper’s question and adjust the reply to sound like your brand.", "Teste eine Kundenfrage und passe die Antwort an den Ton deiner Marke an."],
    Art: Assistant,
  },
  {
    title: ["Go live", "Live gehen"],
    copy: ["Preview the chat on your storefront, then make it available to shoppers.", "Prüfe die Chat-Vorschau in deinem Shop und schalte den Chat für deine Kunden frei."],
    Art: Storefront,
  },
];

function Connection() {
  return <div className={styles.connection}>
    <span><Store size={26}/></span><i/><span><MessageSquare size={25}/></span>
  </div>;
}

function Policies({ german }) {
  return <div className={styles.policies}>
    <span><Truck size={16}/>{german ? "Versand" : "Shipping"}<Check size={14}/></span>
    <span><RotateCcw size={16}/>{german ? "Retouren" : "Returns"}<Check size={14}/></span>
  </div>;
}

function Assistant() {
  return <div className={styles.assistant}>
    <span><Sparkles size={20}/><i/></span>
    <div><b/><b/><b/><MousePointer2 size={21} fill="white"/></div>
  </div>;
}

function Storefront() {
  return <div className={styles.browser}>
    <div><Globe size={12}/><i/></div>
    <span/><span/><span/>
    <b><MessageSquare size={17}/></b>
  </div>;
}

export default function GettingStarted() {
  const { german } = useLandingLanguage();
  const timeline = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 89%", "end 74%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 85, damping: 21 });
  const [current, setCurrent] = useState(0);
  useMotionValueEvent(progress, "change", value => {
    setCurrent(Math.min(steps.length - 1, Math.floor(value * (steps.length - 1) + 0.04)));
  });

  return (
    <section className={styles.section} aria-labelledby="getting-started">
      <h2 id="getting-started">{german ? "So startest du mit Shopreply" : "How to get started"}</h2>
      <p>{german ? "Ein Ausblick auf die geplante Einrichtung deines Shops in vier Schritten." : "A preview of the four steps we’re planning for store setup."}</p>
      <ol ref={timeline} className={styles.steps}>
        {steps.map(({ title, copy, Art }, index) => (
          <li key={title[0]} data-lit={reduced || index <= current}>
            <div className={styles.art} aria-hidden="true"><Art german={german}/></div>
            <div className={styles.marker} aria-hidden="true">
              {index < steps.length - 1 && <div className={styles.rail}>
                <ProgressLine progress={progress} index={index}/>
              </div>}
              <span>0{index + 1}</span>
            </div>
            <div className={styles.text}>
              <h3>{title[german ? 1 : 0]}</h3>
              <p>{copy[german ? 1 : 0]}</p>
            </div>
          </li>
        ))}
      </ol>
      <a href="#demo">{german ? "Live-Demo ausprobieren" : "Try the live demo"}<ArrowRight size={17} aria-hidden="true"/></a>
    </section>
  );
}

function ProgressLine({ progress, index }) {
  const fill = useTransform(progress, [index / (steps.length - 1), (index + 1) / (steps.length - 1)], [0, 1]);
  return <motion.div style={{ "--fill": fill }}/>;
}
