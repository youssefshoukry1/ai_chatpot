"use client";

import { Building2, ClipboardList, FileText, KeyRound, Landmark, ShieldCheck } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import IndustryGuide from "./industry-guide";

export default function Finance() {
  const { german } = useLandingLanguage();
  const t = (en, de) => german ? de : en;
  const topics = [
    [Landmark, t("Joint accounts", "Konto zu zweit"),
      t("Do we both need to complete the application?", "Müssen wir beide den Antrag ausfüllen?"),
      t("Start one joint application. The second applicant gets a separate invitation to complete their details in the bank portal.", "Startet einen gemeinsamen Antrag. Die zweite Person erhält eine eigene Einladung, um ihre Angaben im Bankportal zu ergänzen."),
      t("Account opening guide", "Leitfaden zur Kontoeröffnung")],
    [KeyRound, t("Login help", "Anmeldehilfe"),
      t("I changed phones. How do I sign in again?", "Wie melde ich mich mit meinem neuen Handy an?"),
      t("Open the bank app and select Set up a new device. If your old phone is unavailable, use the recovery option in the app.", "Öffne die Banking-App und wähle Neues Gerät einrichten. Falls du dein altes Handy nicht mehr hast, nutze die Wiederherstellung in der App."),
      t("Device setup", "Gerätewechsel")],
    [Building2, t("Branch visits", "Filialbesuch"),
      t("Where can I book an appointment on Saturday?", "Wo kann ich samstags einen Termin buchen?"),
      t("In the branch finder, filter by Saturday hours. Choose a branch and open its calendar to check available appointments.", "Filtere in der Filialsuche nach Samstagsöffnungszeiten. Wähle eine Filiale und prüfe im Kalender die freien Termine."),
      t("Branch directory", "Filialverzeichnis")],
    [FileText, t("Policy documents", "Dokumente"),
      t("Where can I find my insurance certificate?", "Wo finde ich meinen Versicherungsschein?"),
      t("In the insurer’s portal, open My policies, select the contract and look under Documents for your certificate.", "Öffne im Versicherungsportal Meine Verträge, wähle den Vertrag und suche unter Dokumente nach dem Versicherungsschein."),
      t("Policyholder handbook", "Kundenhandbuch")],
    [ClipboardList, t("Claim status", "Schadenfall"),
      t("How do I know if my photos arrived?", "Sind meine Fotos zur Schadenmeldung angekommen?"),
      t("Open the claim in the portal and check Uploaded files. If a photo is missing, contact your claims team through the case inbox.", "Öffne den Schadenfall im Portal und prüfe Hochgeladene Dateien. Fehlt ein Foto, kontaktiere das Schadenteam über das Postfach zum Fall."),
      t("Claims portal guide", "Anleitung zum Schadenportal")],
    [ShieldCheck, t("Coverage", "Deckung"),
      t("Does my policy cover a stolen bike?", "Ist mein Fahrrad gegen Diebstahl versichert?"),
      t("Look for bicycle theft in your policy schedule. I can’t see your contract. Ask the insurer to check the limits and exclusions for your case.", "Suche in deinen Vertragsunterlagen nach Fahrraddiebstahl. Ich sehe deinen Vertrag nicht. Lass die Grenzen und Ausschlüsse für deinen Fall vom Versicherer prüfen."),
      t("Coverage glossary", "Versicherungsglossar")],
  ];
  const questions = [
    { id:"finance-demo", question:t("Can I test this with my bank account?", "Kann ich das mit meinem Bankkonto testen?"),
      answer:t("No. These examples use fictional procedures. The live demo uses sample store policies and has no connection to a bank or insurer.", "Nein. Die Beispiele zeigen fiktive Abläufe. Die Live-Demo nutzt Shop-Beispieldaten und hat keine Verbindung zu Banken oder Versicherern.") },
    { id:"finance-docs", question:t("What information could a support team provide?", "Welche Informationen könnte das Serviceteam bereitstellen?"),
      answer:t("Public application guides, branch directories and explanations of policy terms could form a starting point. The team would need to review the wording and keep it current.", "Öffentliche Anleitungen, Filialverzeichnisse und Begriffserklärungen wären ein möglicher Ausgangspunkt. Das Team müsste die Texte prüfen und aktuell halten.") },
    { id:"finance-advice", question:t("Can Shopreply recommend a financial product?", "Kann Shopreply ein Finanzprodukt empfehlen?"),
      answer:t("The examples cover service questions only. For a personal recommendation, contact a qualified adviser.", "Die Beispiele behandeln nur Servicefragen. Wende dich für eine persönliche Empfehlung an eine qualifizierte Beratung.") },
    { id:"finance-claims", question:t("Can the assistant approve a claim?", "Kann der Assistent einen Schaden freigeben?"),
      answer:t("No. Only the insurer can review the evidence and decide whether a claim is covered. The example shows where to find the claims portal.", "Nein. Der Versicherer prüft die Nachweise und entscheidet über die Deckung. Das Beispiel zeigt den Weg zum Schadenportal.") },
  ];

  const routes = [
    [t("Application guide", "Anleitung"), t("Each applicant enters their own details in the bank portal.", "Beide Personen geben ihre Daten im Bankportal ein.")],
    [t("Account recovery", "Kontozugang"), t("The bank verifies identity if recovery fails.", "Scheitert die Wiederherstellung, prüft die Bank die Identität.")],
    [t("Branch calendar", "Terminkalender"), t("The branch confirms the appointment.", "Die Filiale bestätigt den Termin.")],
    [t("Policy portal", "Kundenportal"), t("Only the signed-in policyholder can retrieve the document.", "Nur angemeldete Versicherte können das Dokument abrufen.")],
    [t("Claims team", "Schadenteam"), t("A claims handler checks the attachments in the case file.", "Das Schadenteam prüft die Anhänge in der Schadenakte.")],
    [t("Policy specialist", "Vertragsservice"), t("A specialist checks the actual policy before confirming coverage.", "Der Vertragsservice prüft den Vertrag, bevor er die Deckung bestätigt.")],
  ];

  return <IndustryGuide
    id="finance" Icon={Landmark}
    name={t("Finance & insurance", "Finanzen & Versicherungen")}
    title={t("Which requests need a specialist?", "Wann braucht es Fachpersonal?")}
    intro={t("Explore six banking and insurance requests. See where a guide is enough and where a person should take over.", "Sechs Beispiele aus Bank und Versicherung zeigen, wann eine Anleitung reicht und wann ein Mensch übernehmen sollte.")}
    groups={[t("Banking","Bank"), t("Insurance","Versicherung")]}
    topics={topics} routes={routes} questions={questions}
    scenario={t("One move, two different requests", "Ein Umzug, zwei Anliegen")}
    prompt={t("A customer says, “I’ve moved.” What needs to change?", "Eine Kundin sagt: „Ich bin umgezogen.“ Was soll sich ändern?")}
    options={[t("Mailing address","Postadresse"),t("Insured home","Versichertes Objekt")]}
    paths={[[
            t("Confirm that only the postal address is changing.", "Klären, ob sich nur die Postadresse ändert."),
            t("Show where to edit contact details in the portal.", "Auf die Kontaktdaten im Kundenportal verweisen."),
            t("Check the confirmation in the account inbox.", "Die Bestätigung im Postfach prüfen."),
          ], [
            t("Identify the policy that covers the home.", "Den betroffenen Vertrag ermitteln."),
            t("Direct the customer to the insurer’s move form.", "Zum Umzugsformular der Versicherung führen."),
            t("Ask a specialist to review cover at the new property.", "Den Schutz am neuen Wohnort prüfen lassen."),
          ]]}
    privacy={t("Use fictional details in the store demo. Never share passwords, codes, account numbers or claim documents.", "Nutze nur erfundene Angaben in der Shop-Demo. Teile keine Passwörter, Codes, Kontonummern oder Schadenunterlagen.")}
    resources={[["verify-customers",t("Identity checks","Identitätsprüfung")],["contract-details",t("Contract details","Vertragsdetails")]]}
    integrationText={t("Shopreply is exploring helpdesk and email connections for general inquiries. The demo cannot access financial records or process transactions.", "Shopreply prüft Anbindungen an Helpdesk und E-Mail für allgemeine Anfragen. Die Demo kann weder Finanzdaten abrufen noch Transaktionen ausführen.")}
  />;
}
