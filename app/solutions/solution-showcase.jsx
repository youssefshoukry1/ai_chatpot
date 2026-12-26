"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowDown, MessageSquare, ChevronRight, Pause, Play } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { industries, storeSolutions, customerService } from "./store-links";
import s from "./solution-showcase.module.css";

const chatExamples = {
  home: [
    ["Can I order a fabric swatch first?", "Yes. Choose a colour on the sofa page and select Request a swatch.", "Kann ich zuerst ein Stoffmuster bestellen?", "Ja. Wähle auf der Sofaseite eine Farbe und dann „Stoffmuster anfordern“."],
    ["Can I wash the covers?", "The cushion covers are removable. Wash them on a gentle cycle at 30 °C.", "Kann ich die Bezüge waschen?", "Die Kissenbezüge sind abnehmbar. Wasche sie bei 30 °C im Schonwaschgang."]
  ],
  fashion: [
    ["Does the jacket have inside pockets?", "There’s one zipped pocket inside the left panel.", "Hat die Jacke Innentaschen?", "Links innen gibt es eine Tasche mit Reißverschluss."],
    ["Is the lining cotton too?", "Only the outer fabric is cotton. The lining is viscose.", "Ist das Futter auch aus Baumwolle?", "Nur der Oberstoff ist aus Baumwolle. Das Futter ist aus Viskose."]
  ],
  beauty: [
    ["How much is in the travel bottle?", "The small bottle contains 15 ml, half the standard size.", "Wie viel enthält die Reisegröße?", "Die kleine Flasche enthält 15 ml, halb so viel wie die Standardgröße."],
    ["Does the refill include a pump?", "The refill comes with a cap. Keep the pump from your original bottle.", "Hat die Nachfüllflasche eine Pumpe?", "Sie hat nur einen Deckel. Behalte die Pumpe der Originalflasche."]
  ],
  electronics: [
    ["Can I remove the microphone?", "Yes. The microphone unplugs from the left earcup.", "Kann ich das Mikrofon abnehmen?", "Ja. Du kannst es an der linken Ohrmuschel abziehen."],
    ["Is a charging cable included?", "The box includes a USB-C cable. A wall charger is sold separately.", "Ist ein Ladekabel dabei?", "Ein USB-C-Kabel liegt bei. Das Netzteil ist separat erhältlich."]
  ],
  shipping: [
    ["Do you ship to PO boxes?", "Standard post accepts PO boxes. Express delivery needs a street address.", "Liefert ihr an Postfächer?", "Mit Standardversand ja. Für Express brauchen wir eine Straßenadresse."],
    ["Will my preorder delay other items?", "In-stock items ship separately unless you choose combined delivery.", "Verzögert meine Vorbestellung die Lieferung?", "Lagerware wird separat verschickt, außer du wählst eine gemeinsame Lieferung."]
  ],
  returns: [
    ["Can I return just one item?", "Yes. Select only that item on the return form.", "Kann ich nur einen Artikel zurückgeben?", "Ja. Markiere nur diesen Artikel im Rücksendeformular."],
    ["Do I need a printer?", "Choose the QR code option and show the code at the drop-off point.", "Brauche ich einen Drucker?", "Wähle die QR-Code-Option und zeige den Code bei der Abgabe vor."]
  ],
  "damaged-items": [
    ["Should I send the item back now?", "Wait for return instructions from the store before posting it.", "Soll ich den Artikel sofort zurückschicken?", "Warte vor dem Versand auf die Rücksendeanleitung des Shops."],
    ["What if only one part is broken?", "Include the part number from the assembly guide in your report.", "Was ist, wenn nur ein Teil kaputt ist?", "Gib in deiner Meldung die Teilenummer aus der Montageanleitung an."]
  ],
  "customer-service": [
    ["Can I add a photo to my request?", "Reply to the confirmation email with the photo attached.", "Kann ich ein Foto nachreichen?", "Antworte auf die Bestätigungsmail und hänge das Foto an."],
    ["Where can I find my case number?", "Look in the subject line of your support confirmation email.", "Wo finde ich meine Fallnummer?", "Sie steht im Betreff der Bestätigungsmail vom Support."]
  ]
};

function SampleChat({ slug, example, german }) {
  const panel = useRef(null);
  const visible = useInView(panel, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(null);
  const running = playing ?? (reduced === false);
  const items = [example, ...(chatExamples[slug] ?? []).map(row => german ? row.slice(2) : row)];
  const label = running ? (german ? "Pausieren" : "Pause examples") : (german ? "Abspielen" : "Play examples");

  return <figure className={s.sample} ref={panel}>
    <figcaption>
      <MessageSquare size={20} aria-hidden="true"/>
      <strong>Shopreply</strong>
      <small>{german ? "Beispielchat" : "Sample chat"}</small>
      <button type="button" aria-label={label} title={label} onClick={() => setPlaying(!running)}>{running ? <Pause size={16}/> : <Play size={16}/>}</button>
      <Image src={`/industry-photos/${slug}.jpg`} alt="" width={36} height={36} unoptimized/>
    </figcaption>
    <div className={s.track} aria-hidden="true">
      {items.length > 1 && <div className="shop-chat-preview-progress">
        <span key={index} style={{ animationDuration: "6500ms", animationPlayState: running && visible ? "running" : "paused" }}
          onAnimationEnd={() => setIndex(i => (i + 1) % items.length)}/>
      </div>}
    </div>
    <div className={s.frames}>
      {items.map(([question, answer], i) =>
        <div className={s.chat} key={i} aria-hidden={i !== index} data-animate={i === index}>
          <p>{question}</p>
          <p>{answer}</p>
        </div>
      )}
    </div>
    <div className={s.pager}>
      <button type="button" aria-label={german ? "Vorherige Frage" : "Previous question"} onClick={() => setIndex(i => (i + items.length - 1) % items.length)}><ArrowLeft size={17}/></button>
      <span>{german ? "Frage" : "Question"} {index + 1} / {items.length}</span>
      <button type="button" aria-label={german ? "Nächste Frage" : "Next question"} onClick={() => setIndex(i => (i + 1) % items.length)}><ArrowRight size={17}/></button>
    </div>
  </figure>;
}

export function SolutionHero({ slug, title, intro, example, demoQuestion }) {
  const { german } = useLandingLanguage();
  const product = industries.some(item => item.slug === slug);
  const { label, de } = [...industries, ...storeSolutions, customerService].find(item => item.href.endsWith("/" + slug));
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
      <SampleChat key={slug} slug={slug} example={example} german={german}/>
    </div>
  </section>;
}
