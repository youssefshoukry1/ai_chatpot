"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowRight, BookOpen, MessageSquare, MessagesSquare } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import { platformNames } from "./waitlist-platforms";
import styles from "./integration-map.module.css";

// Paths start behind each logo and converge at the Shopreply mark.
const connections = [
  ["shopify", "#80ac36", "M180 65H320C442 65 358 195 500 195", "Answer order questions using order details from your Shopify store.", "Beantworte Bestellfragen mit Daten aus deinem Shopify-Shop."],
  ["woocommerce", "#7f54b3", "M120 195H500", "Check delivery and order status directly from WooCommerce.", "Prüfe Liefer- und Bestellstatus direkt in WooCommerce."],
  ["zendesk", "#03363d", "M180 325H320C442 325 358 195 500 195", "Pass a conversation to your team as a Zendesk ticket.", "Übergib eine Unterhaltung als Zendesk-Ticket an dein Team."],
  ["whatsapp", "#1ebd59", "M820 65H680C558 65 642 195 500 195", "Answer shopper questions in WhatsApp using your store policies.", "Beantworte Kundenfragen auf WhatsApp anhand deiner Shop-Richtlinien."],
  ["gmail", "#ea4335", "M880 195H500", "Send support requests and conversation details to your Gmail inbox.", "Leite Anfragen und Gesprächsdetails an dein Gmail-Postfach weiter."],
  ["instagram", "linear-gradient(35deg,#f9ae38,#e1306c,#833ab4)", "M820 325H680C558 325 642 195 500 195", "Reply to Instagram messages about shipping, returns and tracking.", "Beantworte Instagram-Nachrichten zu Versand, Retouren und Sendungsverfolgung."],
];

export default function IntegrationMap({ onRegister }) {
  const { german, t } = useLandingLanguage();
  const [selected, setSelected] = useState(0);
  const [highlight, setHighlight] = useState(null);
  const map = useRef(null);
  const entered = useInView(map, { once: true, amount: 0.3 });
  const active = connections[selected];
  const name = platformNames[active[0]];

  return (
    <section className={styles.section} id="integrations" aria-labelledby="integrations-heading">
      <h2 id="integrations-heading">{german ? "Verbinde die Tools, die du schon nutzt." : "Connect the tools you already use."}</h2>
      <p>{german ? "Diese Anbindungen sind geplant. Wähle aus, welche du zuerst nutzen möchtest." : "These integrations are planned. Select one to tell us what you’d like us to build first."}</p>
      <div className={styles.map} ref={map} data-entered={entered}>
        <svg className={styles.lines} viewBox="0 0 1000 390" preserveAspectRatio="none" aria-hidden="true">
          {connections.map(([id,,path], index) => (
            <g key={id} data-active={(highlight ?? selected) === index}>
              <path d={path} pathLength="100"/>
              <path d={path} pathLength="100"/>
            </g>
          ))}
        </svg>
        <div className={styles.center}>
          <div><MessageSquare strokeWidth={2.6} aria-hidden="true"/></div>
          <strong>Shopreply</strong>
        </div>
        {connections.map(([id, color], index) => (
          <button type="button" className={styles.node} key={id}
            style={{ "--row": index % 3, "--delay": (index % 3) * 90 + "ms" }}
            data-right={index >= 3} aria-pressed={selected === index} aria-controls="platform-detail"
            onMouseEnter={() => setHighlight(index)} onMouseLeave={() => setHighlight(null)}
            onFocus={() => setHighlight(index)} onBlur={() => setHighlight(null)}
            onClick={() => setSelected(index)}>
            <i aria-hidden="true" style={{ background: color, maskImage: "url(/integrations/" + id + ".svg)" }}/>
            <span>{platformNames[id]}</span>
          </button>
        ))}
      </div>
      <div className={styles.detail} id="platform-detail">
        <div aria-live="polite">
          <h3>{name} <span>{german ? "Geplant" : "Planned"}</span></h3>
          <p>{active[german ? 4 : 3]}</p>
        </div>
        <a href="#waitlist" onClick={() => onRegister(active[0])}>
          {t("Register interest")}<ArrowRight size={16} aria-hidden="true"/>
        </a>
      </div>
      <nav className={styles.links} aria-label={german ? "Demo erkunden" : "Explore the demo"}>
        <a href="#demo-answers" onClick={() => document.getElementById("demo-answers")?.setAttribute("open", "")}><BookOpen size={16} aria-hidden="true"/>{t("Store policies")}</a>
        <a href="#handoff-example"><MessagesSquare size={16} aria-hidden="true"/>{t("Human handoff")}</a>
        <a href="#demo">{t("See how Shopreply works")}<ArrowRight size={16} aria-hidden="true"/></a>
      </nav>
    </section>
  );
}