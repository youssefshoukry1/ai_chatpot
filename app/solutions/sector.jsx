"use client";

import { BookOpen, CalendarDays, FileText, Headphones, HelpCircle, Search } from "lucide-react";
import { useLandingLanguage } from "../landing-language";
import { directory } from "./directory";
import { guides } from "./industry-data";
import IndustryGuide from "./industry-guide";

const icons = [Search, FileText, BookOpen, CalendarDays, HelpCircle, Headphones];
const related = {
  manufacturing: ["contract-details", "find-branch"],
  tourism: ["book-appointment", "find-branch"],
  energy: ["change-address", "contract-details"],
  education: ["verify-customers", "book-appointment"],
  "public-sector": ["find-branch", "book-appointment"],
};

export default function Sector({ slug }) {
  const { german } = useLandingLanguage();
  const lang = german ? "de" : "en";
  const t = (en, de) => german ? de : en;
  const { Icon, [lang]: data } = guides[slug];
  const { requests, ...content } = data;
  const name = directory.industries.find(entry => entry.slug === slug)[lang][0];
  const resources = related[slug].map(key => [key, directory["use-cases"].find(item => item.slug === key)[lang][0]]);
  const questions = [
    { id: "sources", question: t("What information would the assistant need?", "Welche Informationen braucht der Assistent?"),
      answer: t("Start with approved instructions for these topics: ", "Beginne mit geprüften Anleitungen für diese Themen: ") + requests.slice(0,4).map(item => item.source).join(", ") + "." },
    { id: "review", question: t("Which requests need a person?", "Wann übernimmt ein Mensch?"),
      answer: requests.filter(item => item.review).map(item => item.next).join(" ") },
    { id: "actions", question: t("Can I submit a real request here?", "Kann ich hier eine echte Anfrage stellen?"),
      answer: t("No. These examples show possible replies. Use your provider’s official service channels for real requests.", "Nein. Hier siehst du mögliche Antworten. Nutze für echte Anfragen die offiziellen Servicekanäle des Anbieters.") },
    { id: "access", question: t("How can I try Shopreply?", "Wie kann ich Shopreply testen?"),
      answer: t("Explore the store demo with fictional questions or join the waitlist to express interest in the beta.", "Teste die Shop-Demo mit erfundenen Fragen oder melde dich bei Interesse an der Beta auf der Warteliste an.") },
  ];
  return <IndustryGuide {...content} id={slug} name={name} Icon={Icon} resources={resources}
    questions={questions}
    topics={requests.map(({label,question,answer,source},i) => [icons[i],label,question,answer,source])}
    routes={requests.map(({review,source,next}) => [review ? source : t("Next step","Nächster Schritt"), next, review])}
    privacy={t("Use fictional details in the demo. Send documents and personal information only through your provider’s official channels.", "Verwende in der Demo erfundene Angaben. Übermittle Dokumente und persönliche Daten nur über die offiziellen Kanäle des Anbieters.")}
    integrationText={t("Shopreply is exploring email and helpdesk connections. The current store demo cannot read external records or submit requests.", "Shopreply prüft Anbindungen an E-Mail und Helpdesk. Die Shop-Demo kann keine externen Daten abrufen oder Anträge stellen.")}
  />;
}
