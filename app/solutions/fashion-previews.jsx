import WorkspacePreview from "./workspace-preview";
import { CircleCheck } from "lucide-react";
import s from "./fashion-previews.module.css";

export function PreviewRow({ scene, german, area, title, copy, record, rows }) {
  return <section className={s.row}>
    <div>
      <span>{area}</span>
      <h2>{title}</h2>
      <p>{copy}</p>
      <ul>{rows.map(([label, value]) =>
        <li key={label}><CircleCheck size={18} aria-hidden="true"/>
          <span><strong>{label}</strong> · {value}</span>
        </li>)}</ul>
    </div>
    <WorkspacePreview scene={scene} rows={rows} german={german} record={record}/>
  </section>;
}

export default function FashionPreviews({ german }) {
  const t = (en, de) => german ? de : en;
  const previews = [
    {
      key: "sizing",
      area: t("Size questions", "Größenfragen"),
      title: t("What does a medium measure?", "Wie groß ist Größe M?"),
      copy: t("A shopper comparing two jackets needs the measurements for the exact cut. The dashboard groups questions about chest width, sleeve length and sizing.", "Wer zwei Jacken vergleicht, braucht die Maße für den jeweiligen Schnitt. Das Dashboard zeigt Fragen zu Brustweite, Ärmellänge und Größe."),
      record: t("Cropped jacket", "Kurzjacke"),
      rows: [
        [t("Cut", "Schnitt"), t("Cropped jacket", "Kurzjacke")],
        [t("Chest width", "Brustweite"), "52 cm"],
        [t("Sleeve length", "Ärmellänge"), "60 cm"],
      ],

    },
    {
      key: "exchange",
      area: t("Exchange requests", "Umtauschanfragen"),
      title: t("When does a sale item qualify?", "Wann ist ein Umtausch möglich?"),
      copy: t("A discount alone doesn’t settle an exchange request. See which shoppers ask about deadlines, tags and sale items.", "Ein Rabatt allein entscheidet noch nicht über den Umtausch. Hier siehst du Fragen zu Fristen, Etiketten und reduzierter Ware."),
      record: t("Size exchanges", "Größenumtausch"),
      rows: [
        [t("Sale terms", "Aktionsbedingungen"), t("Check exclusions", "Ausnahmen prüfen")],
        [t("Condition", "Zustand"), t("Check original tags", "Originaletiketten prüfen")],
        [t("Deadline", "Frist"), t("Compare the delivery date", "Lieferdatum abgleichen")],
      ],

    }
  ];
  return previews.map(({ key, ...preview }) =>
    <PreviewRow key={key} scene={key} german={german} {...preview}/>);
}
