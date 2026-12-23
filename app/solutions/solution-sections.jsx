"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, MessageSquare, MessageCircleQuestion, FileText } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { industries, storeSolutions, customerService } from "./store-links";
import { IntegrationSection } from "./publishing-integrations";
import FashionPreviews from "./fashion-previews";
import { workspaceFor } from "./workspace-data";
import preview from "./fashion-previews.module.css";
import s from "./solution-sections.module.css";

const destinations = [...industries, ...storeSolutions, customerService];
const stepIcons = [MessageCircleQuestion, BookOpen, MessageSquare];

export default function SolutionSections({ slug }) {
  const { german } = useLandingLanguage();
  const t = (en,de) => german ? de : en;
  const data = workspaceFor(slug,t);
  const labels = [t("Customer question","Kundenfrage"), t("Store knowledge","Shop-Wissen"), t("Suggested answer","Antwortvorschlag")];
  return <>
    <div className={s.workspace}>
      {slug === "fashion" ? <FashionPreviews german={german}/> :
        <section className={preview.row}>
          <div>
            <span>{t("Inside your workspace","Einblick in deinen Arbeitsbereich")}</span>
            <h2>{data.title}</h2><p>{data.copy}</p>
          </div>
          <figure className={preview.frame}>
            <figcaption><MessageSquare size={18}/>Shopreply<small>{t("Sample preview","Beispielansicht")}</small></figcaption>
            <div className={preview.panel}>
              <strong><BookOpen size={16}/>{t("Knowledge base","Wissensdatenbank")}</strong>
              <h3>{data.record}</h3>
              <dl>{data.rows.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
              <small><FileText size={14}/>{t("Sample store data","Beispieldaten eines Shops")}</small>
            </div>
          </figure>
        </section>}
    </div>
    <section className={s.flow}>
      <div className={s.wrap}>
        <h2>{t("How Shopreply would handle it","So könnte Shopreply antworten")}</h2>
        <ol>{data.steps.map((step,i) => {
          const Icon = stepIcons[i];
          return <li key={i}><div><Icon size={21}/>0{i+1}</div><h3>{labels[i]}</h3><p>{step}</p></li>;
        })}</ol>
      </div>
    </section>
    <IntegrationSection id="retail-tools">
      <div>
        <h2 id="retail-tools">{t("Planned store integrations","Geplante Shop-Anbindungen")}</h2>
        <p>{t("Shopify and WooCommerce connections are planned. The demo uses sample data and has no access to your store account.", "Anbindungen an Shopify und WooCommerce sind geplant. Die Demo nutzt Beispieldaten und hat keinen Zugriff auf dein Shop-Konto.")}</p>
      </div>
    </IntegrationSection>
    <section className={s.wrap}>
      <h2>{t("Explore related solutions","Weitere passende Lösungen")}</h2>
      <div className={s.links}>
        {data.related.map(key => {
          const { href, Icon, label, de } = destinations.find(item => item.href.endsWith("/" + key));
          return <Link href={href} key={href}><Icon size={22}/>{german ? de : label}<ArrowUpRight size={18}/></Link>;
        })}
      </div>
    </section>
  </>;
}
