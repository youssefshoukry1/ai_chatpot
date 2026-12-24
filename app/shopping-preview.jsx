"use client";

import Image from "next/image";
import { ArrowUp, MessageSquare } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import s from "./shopping-preview.module.css";

const jackets = [
  ["Summit Black", "Summit Schwarz", 399],
  ["Summit Navy", "Summit Marine", 399],
  ["Glacier Grey", "Glacier Grau", 240],
  ["Alpine Blue", "Alpine Blau", 349],
  ["Alpine Red", "Alpine Rot", 349],
  ["Tundra Gold", "Tundra Gold", 240],
];

export default function ShoppingPreview({ t, running, visible }) {
  const [elapsed, setElapsed] = useState(0);
  const reduced = useReducedMotion();
  const feed = useRef(null);
  const question = t("I need a men’s ski jacket in size L.", "Ich suche eine Herren-Skijacke in Größe L.");
  const followup = t("Is the red one under $350?", "Kostet die rote weniger als 350 $?");

  useEffect(() => {
    if (!visible) return setElapsed(0);
    if (!running || reduced) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      setElapsed(value => value + delta);
    }, 50);
    return () => clearInterval(timer);
  }, [running, visible, reduced]);

  const time = reduced ? 13000 : elapsed;
  const stage = [1900, 2700, 6500, 9200, 10000].filter(ms => time >= ms).length;
  const showCatalog = time >= 4250;
  const typing = stage === 0 || stage === 3;
  const draft = stage === 0 ? question.slice(0, Math.ceil(question.length * time / 1700))
    : stage === 3 ? followup.slice(0, Math.floor(followup.length * Math.max(0, time - 7200) / 1700)) : "";

  useEffect(() => {
    const el = feed.current;
    if (!stage || reduced) return;
    const firstRow = el.querySelector("." + s.products);
    const offset = firstRow ? firstRow.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop : 0;
    el.scrollTo({ top: stage >= 3 ? el.scrollHeight : showCatalog ? offset : 0, behavior: "smooth" });
  }, [stage, reduced, showCatalog]);

  return <div className={s.chat}>
    <div className={s.feed} ref={feed} tabIndex={0} role="region" aria-label={t("Sample shopping conversation", "Beispiel für eine Kaufberatung")}>
      <div className={s.greeting}><MessageSquare size={16}/>{t("What are you looking for today?", "Was suchst du heute?")}</div>
      {stage >= 1 && <p className={s.sent}>{question}</p>}
      {stage === 1 && <p className={s.reply}>•••</p>}
      {stage >= 2 && <>
        <p className={s.reply}>{t("Here are six ski jackets in L, from $240 to $399.", "Hier sind sechs Skijacken in L von 240 bis 399 $.")}</p>
        <div className={s.products}>
          {jackets.map(([en,de,price],i) =>
            <div key={en} style={{opacity: Math.min(1, Math.max(0, (time - 2950 - i * 320) / 400))}}>
              <Image src={"/sample-jackets/ski-" + i + ".webp"} alt="" width={512} height={512} unoptimized/>
              <span>{t(en,de)}</span><b>{t("$"+price, price+" $")}</b>
            </div>)}
        </div>
      </>}
      {stage >= 3 && <p className={s.reply}>{t("Any color or budget in mind?", "Welche Farbe oder Preisspanne passt dir?")}</p>}
      {stage >= 4 && <p className={s.sent}>{followup}</p>}
      {stage === 5 && <p className={s.reply}>{t("Yes, the Alpine Red is $349 and comes in size L.", "Ja, die Alpine Rot kostet 349 $ und ist in L erhältlich.")}</p>}
    </div>
    <div className={s.composer} aria-hidden="true">
      <span data-typing={typing}>{draft || (typing ? "" : t("Ask a question…", "Frage stellen…"))}</span><ArrowUp size={17}/>
    </div>
  </div>;
}
