"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { BookOpen, Check, Mail, MessageSquare, Monitor, RefreshCw, RotateCcw, ShieldCheck, UserRound } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import styles from "./security-privacy.module.css";

export default function SecurityPrivacy() {
  const { german } = useLandingLanguage();
  const panel = useRef(null);
  const entered = useInView(panel, { once: true, amount: 0.35 });
  const [replay, setReplay] = useState(0);
  const facts = [
    {
      Icon: Monitor,
      title: german ? "Direkt im Browser" : "In your browser",
      text: german
        ? "Die Demo vergleicht deine Frage direkt im Browser mit den Beispielrichtlinien. Sie sendet den Chat an keinen KI-Dienst."
        : "The demo matches your question to a sample policy in your browser. It doesn’t send the chat to an AI service.",
    },
    {
      Icon: RefreshCw,
      title: german ? "Neustart beim Neuladen" : "Reset on refresh",
      text: german
        ? "Lade die Seite neu, um deine Nachrichten zu löschen und die ursprünglichen Beispielantworten wiederherzustellen."
        : "Refresh the page to clear your messages and restore the original sample answers.",
    },
    {
      Icon: Mail,
      title: german ? "Separate Warteliste" : "Separate waitlist",
      text: german
        ? "Bei der Anmeldung speichern wir deine E-Mail-Adresse, den Zeitpunkt und ggf. Plattform, Tarif und Abrechnungszeitraum. Der Chat bleibt getrennt."
        : "When you join, we save your email, signup time and any platform, plan or billing period you select. Your chat stays separate.",
    },
  ];

  return (
    <section id="security-privacy" className={styles.section} aria-labelledby="privacy-title">
      <div className={styles.layout}>
        <div>
          <div className={styles.label}><ShieldCheck size={18} aria-hidden="true"/>{german ? "Sicherheit & Datenschutz" : "Security & Privacy"}</div>
          <h2 id="privacy-title">{german ? "Was passiert mit deinen Daten?" : "Where does your data go?"}</h2>
          <ul className={styles.facts}>
            {facts.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon size={20} aria-hidden="true"/>
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.panel} ref={panel}>
          <div className={styles.bar}>
            <Monitor size={16} aria-hidden="true"/>
            {german ? "Shopreply-Demo im Browser" : "Shopreply demo in your browser"}
            <button type="button" onClick={() => setReplay(n => n + 1)}>
              <RotateCcw size={14} aria-hidden="true"/>{german ? "Wiederholen" : "Replay"}
            </button>
          </div>
          <div key={replay} className={styles.flow} data-play={entered || replay > 0}>
            <div className={styles.question}>
              <UserRound size={16} aria-hidden="true"/>{german ? "Eine Nachricht eingeben" : "Enter a demo message"}
            </div>
            <div className={styles.wire} aria-hidden="true"/>
            <div className={styles.match}>
              <MessageSquare size={20} aria-hidden="true"/>
              <strong>Shopreply</strong>
              <span>{german ? "Lokale Verarbeitung" : "Processed in this browser"}</span>
            </div>
            <div className={styles.wire} aria-hidden="true"/>
            <div className={styles.policy}>
              <BookOpen size={17} aria-hidden="true"/>{german ? "Lokale Beispielantwort" : "Local sample answer"}<Check size={15} aria-hidden="true"/>
            </div>
            <div className={styles.wire} aria-hidden="true"/>
            <div className={styles.reply}>
              <strong>{german ? "Beim Neuladen" : "On refresh"}</strong>
              <p>{german ? "Der Chat wird geleert. Ein Eintrag auf der Warteliste bleibt bestehen." : "The chat clears. Your waitlist signup stays on file."}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
