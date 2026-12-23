import Image from "next/image";
import { BookOpen, Bot, MessageSquare, FileText } from "lucide-react";
import s from "./fashion-previews.module.css";

// Set these to paths in public/ when the dashboard captures are ready.
const captures = { en: { sizing: null, exchange: null }, de: { sizing: null, exchange: null } };

export default function FashionPreviews({ german }) {
  const t = (en, de) => german ? de : en;
  const shots = captures[german ? "de" : "en"];
  const previews = [
    {
      key: "sizing", Icon: BookOpen,
      area: t("Knowledge base", "Wissensdatenbank"),
      title: t("What does a medium measure?", "Wie groß ist Größe M?"),
      copy: t("A shopper comparing two jackets needs the measurements for the exact cut. Here’s how a store could organize a size chart by style and size.", "Wer zwei Jacken vergleicht, braucht die Maße für den jeweiligen Schnitt. So könnte ein Shop die Maße nach Modell und Größe ordnen."),
      heading: t("Cropped jacket", "Kurzjacke"),
      body: <table>
        <caption>{t("Garment laid flat · cm", "Flach gemessen · cm")}</caption>
        <thead><tr><th>{t("Size","Größe")}</th><th>{t("Chest width","Brustweite")}</th><th>{t("Sleeve","Ärmel")}</th></tr></thead>
        <tbody>{[["S",49,59],["M",52,60],["L",55,61]].map(([size,width,length]) =>
          <tr key={size}><th scope="row">{size}</th><td>{width}</td><td>{length}</td></tr>)}</tbody>
      </table>
    },
    {
      key: "exchange", Icon: Bot,
      area: t("Agent builder", "Assistent einrichten"),
      title: t("When does a sale item qualify?", "Wann ist ein Umtausch möglich?"),
      copy: t("A discount alone doesn’t settle an exchange request. This sample rule shows how a store could distinguish regular discounts from items marked final sale.", "Ein Rabatt allein entscheidet noch nicht über den Umtausch. Diese Beispielregel unterscheidet reduzierte Ware von Artikeln, die ausdrücklich vom Umtausch ausgeschlossen sind."),
      heading: t("Size exchanges", "Größenumtausch"),
      body: <dl>{[
        [t("Time limit","Frist"),t("14 days after delivery","14 Tage ab Lieferung")],
        [t("Condition","Bedingung"),t("Tags attached","Etiketten vorhanden")],
        [t("Exception","Ausnahme"),t("Final sale","Umtausch ausgeschlossen")],
        [t("Ask the store","Shop fragen"),t("Size availability","Verfügbare Größen")]
      ].map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    }
  ];
  return previews.map(({ key, Icon, area, title, copy, heading, body }) =>
    <section className={s.row} key={key}>
      <div><span>{area}</span><h2>{title}</h2><p>{copy}</p></div>
      {shots[key] ? <Image className={s.capture} src={shots[key]} width={1200} height={780} alt={area + " — " + heading}/> :
        <figure className={s.frame}>
          <figcaption><MessageSquare size={18}/>Shopreply<small>{t("Sample preview","Beispielansicht")}</small></figcaption>
          <div className={s.panel}>
            <strong><Icon size={16}/>{area}</strong>
            <h3>{heading}</h3>
            {body}
            <small><FileText size={14}/>{key === "sizing" ? t("Size guide","Größentabelle") : t("Exchange policy","Umtauschregeln")}</small>
          </div>
        </figure>}
    </section>);
}
