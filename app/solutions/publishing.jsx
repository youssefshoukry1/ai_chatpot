"use client";

import IndustryTopics from "./industry-topics";
import Link from "next/link";
import { ArrowRight, CalendarDays, CheckCircle2, CreditCard, Headphones, KeyRound, Layers, LockKeyhole, MessageSquare, Newspaper, PenLine, ShieldCheck, Ticket } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import s from "./publishing.module.css";

export default function Publishing() {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const topics = [
    [CalendarDays, t("Delivery pause", "Lieferpause"), t("I’m away next week. Can I pause my paper?", "Ich verreise nächste Woche. Kann ich die Lieferung pausieren?"), t("Open Delivery in your account, choose Pause and enter your travel dates. Check the earliest available date before confirming.", "Öffne die Lieferung in deinem Konto, wähle Pause und gib deine Reisedaten ein. Prüfe vor der Bestätigung den frühesten Starttermin."), t("Delivery calendar", "Lieferkalender")],
    [Layers, t("Subscription plans", "Abomodelle"), t("Can I read online without getting a newspaper?", "Kann ich ohne gedruckte Zeitung online lesen?"), t("The digital plan covers web articles and the e-paper. Choose the weekend bundle if you also want a printed Saturday edition.", "Das Digitalabo enthält Webartikel und E-Paper. Im Wochenendpaket bekommst du zusätzlich die gedruckte Samstagsausgabe."), t("Plan comparison", "Tarifvergleich")],
    [CreditCard, t("Pricing", "Preise"), t("What will I pay after the trial?", "Was zahle ich nach dem Probeabo?"), t("The renewal price is listed below the introductory offer. For an existing subscription, check your confirmation email for the agreed rate.", "Der Folgepreis steht unter dem Einstiegsangebot. Bei einem laufenden Abo findest du deinen Preis in der Bestätigungsmail."), t("Trial terms", "Probebedingungen")],
    [Newspaper, t("Digital edition", "E-Paper"), t("Can I read today’s issue on the train without Wi-Fi?", "Kann ich die Ausgabe im Zug ohne WLAN lesen?"), t("Open today’s issue in the app while you’re online and tap Download. You’ll find it under Saved editions.", "Öffne die Ausgabe online in der App und tippe auf Herunterladen. Du findest sie unter Gespeicherte Ausgaben."), t("Reader app guide", "App-Anleitung")],
    [Ticket, t("Reader benefits", "Abovorteile"), t("How do I get a discount for an author event?", "Wie bekomme ich Rabatt auf eine Lesung?"), t("Sign in and open Reader events. Events with a subscriber rate have a ticket link next to the date.", "Melde dich an und öffne die Leserveranstaltungen. Bei Terminen mit Abopreis steht der Ticketlink neben dem Datum."), t("Member benefits", "Mitgliedervorteile")],
    [KeyRound, t("Login help", "Anmeldehilfe"), t("I reset my password but the article is still locked.", "Trotz neuem Passwort bleibt der Artikel gesperrt."), t("Check that you signed in with your subscription email. If it matches, send the article link to reader support so they can check your access.", "Prüfe, ob du mit deiner Abo-Adresse angemeldet bist. Wenn sie stimmt, schicke den Artikellink zur Prüfung an den Leserservice."), t("Access troubleshooting", "Zugangsprobleme")],
  ];
  const benefits = [
    [LockKeyhole, t("At the paywall", "An der Bezahlschranke"), t("Show subscribers where to sign in and help new readers compare plans before they leave the article.", "Zeige Abonnenten die Anmeldung und hilf neuen Lesern, direkt am Artikel Tarife zu vergleichen.")],
    [Headphones, t("In reader support", "Im Leserservice"), t("Give clear steps for routine requests. Leave refunds, billing disputes and access checks to your team.", "Erkläre häufige Anliegen Schritt für Schritt. Dein Team übernimmt Erstattungen, Rechnungsfragen und Zugangsprüfungen.")],
    [PenLine, t("In your editorial voice", "Im Ton deiner Redaktion"), t("Use the names readers already see in your app, from subscription tiers to sections of the archive.", "Verwende die Begriffe aus deiner App, von den Namen der Abos bis zu den Rubriken im Archiv.")],
  ];

  return <div className={s.page}>
    <section className={s.hero}>
      <div className={s.split}>
        <div>
          <Link href="/solutions/use-cases" className={s.label}>{t("Use cases", "Anwendungsfälle")} / {t("Media & publishing", "Medien & Verlage")}</Link>
          <h1>{t("Help readers get back to the story.", "Damit Leser direkt weiterlesen können.")}</h1>
          <p>{t("See how Shopreply could guide readers through a paywall, explain subscription options and help them find the right edition.", "So könnte Shopreply beim Zugang zu Artikeln helfen, Abos erklären und Leser zur richtigen Ausgabe führen.")}</p>
          <div className={s.actions}><a href="#reader-topics">{t("Explore examples", "Beispiele ansehen")} <ArrowRight size={17}/></a><a href="#waitlist">{t("Get early access", "Frühzugang sichern")}</a></div>
        </div>
        <div className={s.paper}>
          <div className={s.mast}><Newspaper/> The Daily Journal <small>{t("Sample edition", "Beispielausgabe")}</small></div>
          <div className={s.headline}>{t("How a city reclaimed its river", "Wie die Stadt ihren Fluss zurückgewann")}</div>
          <div className={s.lines} aria-hidden="true"/>
          <div className={s.lock}><LockKeyhole size={14}/>{t("Subscribers only", "Nur für Abonnenten")}</div>
          <div className={s.chat}>
            <strong><MessageSquare size={18}/> Shopreply</strong>
            <p>{t("I already get the paper. Why can’t I read this?", "Ich bekomme die Zeitung. Warum ist der Artikel gesperrt?")}</p>
            <p>{t("If your plan includes web access, select Activate digital access and use the email from your subscription confirmation.", "Wenn dein Abo Webzugang enthält, wähle Digitalzugang aktivieren und nutze die E-Mail-Adresse aus deiner Abobestätigung.")}</p>
          </div>
        </div>
      </div>
    </section>
    <section className={s.benefits}>
      {benefits.map(([Icon,title,copy]) => <div key={title}><Icon size={26}/><h2>{title}</h2><p>{copy}</p></div>)}
    </section>
    <IndustryTopics id={"reader-topics"} topics={topics}
          title={t("What readers ask", "Was Leser fragen")}
          description={t("Choose a topic to see a sample reply based on a fictional publisher’s policies.", "Wähle ein Thema für eine Beispielantwort nach den Regeln eines fiktiven Verlags.")}
    />
    <section className={s.split}>
      <div>
        <span className={s.label}>{t("Why Shopreply", "Warum Shopreply")}</span>
        <h2>{t("One reply template for every edition", "Eine Antwortvorlage für alle Ausgaben")}</h2>
        <p>{t("Start with a reader question, add the rule for each edition and specify when a person should take over. Here’s a sample brief for your support team.", "Beginne mit einer Leserfrage, ergänze die Regel für jede Ausgabe und lege fest, wann dein Team übernimmt. So könnte eine Vorlage aussehen.")}</p>
      </div>
      <div className={s.template}>
        <strong><Newspaper/>{t("Archive access", "Archivzugang")}</strong>
        {[[t("Reader intent","Anliegen"),t("Find an older issue","Ältere Ausgabe finden")],[t("Digital plan","Digitalabo"),t("Current year only","Nur laufendes Jahr")],[t("Premium plan","Premiumabo"),t("Full archive","Gesamtes Archiv")],[t("Team review","Teamprüfung"),t("An included issue is locked","Enthaltene Ausgabe gesperrt")]].map(([key,value])=><div key={key}><CheckCircle2 size={16}/>{key}<b>{value}</b></div>)}
      </div>
    </section>
    <section className={s.dark}>
      <div className={s.split}>
        <div>
          <ShieldCheck size={30}/>
          <h2>{t("Keep account details private", "Abodaten schützen")}</h2>
          <p>{t("The live demo uses sample store data. It cannot check subscriptions, change payments or unlock articles. Please use fictional details only.", "Die Live-Demo nutzt Beispieldaten eines Shops. Sie kann keine Abos prüfen, Zahlungen ändern oder Artikel freischalten. Bitte verwende nur erfundene Angaben.")}</p>
        </div>
        <div className={s.resources}>
          <strong>{t("Resources", "Ressourcen")}</strong>
          <Link href="/#security-privacy">{t("Security & privacy", "Sicherheit & Datenschutz")}<ArrowRight/></Link>
          <Link href="/solutions/teams/customer-service">{t("Customer service examples", "Beispiele für den Kundenservice")}<ArrowRight/></Link>
          <Link href="/demo">{t("Try the store demo", "Shop-Demo testen")}<ArrowRight/></Link>
        </div>
      </div>
    </section>
  </div>;
}
