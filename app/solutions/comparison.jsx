import { CircleCheck, CircleX } from "lucide-react";
import { HeroWaves } from "../demo-visuals";
import s from "./comparison.module.css";

export default function Comparison({ topics, t }) {
  const manual = [
    t(`Your team answers repeat questions about “${topics[0]}” by email.`, `Dein Team beantwortet wiederkehrende Fragen zum Thema „${topics[0]}“ per E-Mail.`),
    t(`Customers search multiple pages for “${topics[1]}”.`, `Kunden suchen auf mehreren Seiten nach Informationen zum Thema „${topics[1]}“.`),
    t("Even a simple question can wait until the next shift.", "Auch einfache Fragen bleiben bis zur nächsten Schicht offen."),
    t("Routine requests and exceptions land in the same inbox.", "Standardfragen und Sonderfälle landen im selben Postfach.")
  ];
  const assisted = [
    t(`Shopreply could explain “${topics[0]}” using your published information.`, `Shopreply könnte Fragen zu „${topics[0]}“ anhand deiner veröffentlichten Inhalte beantworten.`),
    t(`A reply about “${topics[1]}” could link directly to the source.`, `Eine Antwort zum Thema „${topics[1]}“ könnte direkt auf die Quelle verweisen.`),
    t("Customers could find answers outside office hours when the details are published.", "Bei veröffentlichten Informationen könnten Kunden auch außerhalb der Servicezeiten Antworten finden."),
    t("If the policy leaves a question open, the assistant could suggest who to contact.", "Bleibt eine Frage offen, könnte der Assistent die passende Anlaufstelle nennen.")
  ];

  return <section id="comparison" className={s.section} aria-labelledby="compare-title">
    <h2 id="compare-title">{t("When the same questions keep coming up", "Wenn sich Kundenfragen wiederholen")}</h2>
    <p>{t("How everyday support could change with Shopreply.", "So könnte Shopreply deinen Supportalltag verändern.")}</p>
    <div className={s.cards}>
      {[manual, assisted].map((lines, index) => {
        const Icon = index ? CircleCheck : CircleX;
        return <article key={index}>
          {index === 1 && <div className={s.waves} aria-hidden="true"><HeroWaves/></div>}
          <h3>{index ? t("With Shopreply", "Mit Shopreply") : t("Without Shopreply", "Ohne Shopreply")}</h3>
          <ul>{lines.map(line => <li key={line}><Icon size={20} aria-hidden="true"/>{line}</li>)}</ul>
          {index === 1 && <footer><strong>{t("Your team decides", "Dein Team entscheidet")}</strong>{topics[4]}</footer>}
        </article>;
      })}
    </div>
  </section>;
}
