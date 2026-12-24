"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, BookOpen, MessageSquare, MessageCircleQuestion } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { industries, storeSolutions, customerService } from "./store-links";
import { IntegrationSection } from "./publishing-integrations";
import FashionPreviews, { PreviewRow } from "./fashion-previews";
import { workspaceFor } from "./workspace-data";
import s from "./solution-sections.module.css";

const destinations = [...industries, ...storeSolutions, customerService];
const stepIcons = [MessageCircleQuestion, BookOpen, MessageSquare];

export default function SolutionSections({ slug }) {
  const steps = useRef(null);
  const visible = useInView(steps, { amount: 0.25, once: true });
  const { german } = useLandingLanguage();
  const t = (en,de) => german ? de : en;
  const data = workspaceFor(slug,t);
  const labels = [t("Customer question","Kundenfrage"), t("Store knowledge","Shop-Wissen"), t("Suggested answer","Antwortvorschlag")];
  return <>
    <div className={s.workspace}>
      {slug === "fashion" ? <FashionPreviews german={german}/> :
        <PreviewRow scene={slug} german={german} area={t("Inside your workspace","Einblick in deinen Arbeitsbereich")} {...data}/>}
    </div>
    <section className={s.flow} id="answer-flow">
      <div className={s.wrap}>
        <h2>{t("How Shopreply would handle it","So könnte Shopreply antworten")}</h2>
        <ol ref={steps} className={visible ? s.running : undefined}>{data.steps.map((step,i) => {
          const Icon = stepIcons[i];
          return <li key={i} style={{ "--delay": i * 650 + "ms" }}>
            <div className={s.node} aria-hidden="true"><Icon size={21}/></div>
            <h3><span aria-hidden="true">0{i+1}</span>{labels[i]}</h3>
            <p>{step}</p>
          </li>;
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
