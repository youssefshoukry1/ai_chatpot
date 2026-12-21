"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { platformNames } from "../waitlist-platforms";
import styles from "./publishing-integrations.module.css";

const tools = ["zendesk", "gmail", "whatsapp", "instagram", "woocommerce"];

export default function PublishingIntegrations() {
  const { german } = useLandingLanguage();
  return <IntegrationSection id="publishing-tools" platforms={tools}>
      <div>
        <h2 id="publishing-tools">{german ? "Geplante Integrationen für Verlage" : "Planned integrations for publishers"}</h2>
        <p>{german
          ? "Künftig könnte Shopreply Fragen zu digitalen Ausgaben aus deinen Nachrichtenkanälen beantworten und gesperrte Zugänge zur Prüfung an den Leserservice weiterleiten."
          : "Shopreply could answer questions about digital editions across your messaging channels and send access issues to your subscriber support team for review."}</p>
      </div>
  </IntegrationSection>;
}

export function IntegrationSection({ id, platforms, children }) {
  const { german } = useLandingLanguage();
  return (
    <section className={styles.section} aria-labelledby={id}>
      {children}
      <div className={styles.grid}>
        {platforms.map(id => (
          <div key={id}>
            <span aria-hidden="true" style={{ maskImage: `url(/integrations/${id}.svg)` }}/>
            {platformNames[id]}
          </div>
        ))}
        <Link href="/#integrations">{german ? "Alle Integrationen" : "All integrations"} <ArrowRight size={17} aria-hidden="true"/></Link>
      </div>
    </section>
  );
}
