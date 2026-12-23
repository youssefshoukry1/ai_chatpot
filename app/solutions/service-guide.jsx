"use client";

import SolutionSections from "./solution-sections";
import FAQ from "../faq";
import { useLandingLanguage } from "../landing-language";
import { directory } from "./directory";
import { SolutionHero, QuestionExplorer } from "./solution-showcase";

const cases = {
  shipping: {
    heading: ["Before the order ships", "Vor dem Versand"],
    prompts: [["How is delivery time calculated?", "Wie wird die Lieferzeit berechnet?"], ["When is shipping free?", "Wann ist der Versand kostenlos?"], ["Can I promise a delivery date?", "Kann ich einen Liefertermin zusagen?"]],
    topics: [
      [["Delivery time","Lieferzeit"],["Will it arrive in three days?","Kommt es in drei Tagen an?"],["Standard delivery takes 3–5 business days. Three days is the earliest estimate, not a guaranteed date.","Die Standardlieferung dauert 3–5 Werktage. Drei Tage sind die früheste Schätzung, kein fester Termin."],["Delivery window","Lieferzeit"]],
      [["Free shipping","Gratisversand"],["My cart is exactly $75. Does it qualify?","Mein Warenkorb liegt bei genau 75 $. Reicht das?"],["Free standard shipping applies to orders over $75. At exactly $75, the shipping charge still applies.","Der Standardversand ist bei über 75 $ kostenlos. Bei genau 75 $ fallen noch Versandkosten an."],["Shipping rates","Versandkosten"]],
      [["Gift orders","Geschenke"],["I need a gift by Friday. Can you check?","Ich brauche ein Geschenk bis Freitag. Geht das?"],["Please ask the store to check the dispatch cutoff and destination before you order.","Frag vor der Bestellung beim Shop nach Annahmeschluss und Lieferzeit für dein Ziel."],["Dispatch guide","Versandhinweise"]],
    ],
  },
  returns: {
    heading: ["Does this return qualify?", "Ist eine Rückgabe möglich?"],
    prompts: [["When does the return window start?", "Wann beginnt die Rückgabefrist?"],["Which products qualify?", "Welche Artikel kommen infrage?"],["Who decides on exceptions?", "Wer entscheidet über Ausnahmen?"]],
    topics: [
      [["Deadline","Frist"],["I ordered five weeks ago but received it last week. Am I too late?","Vor fünf Wochen bestellt, letzte Woche erhalten. Bin ich zu spät?"],["The 30 days start on delivery. You’re still within the window if it arrived last week.","Die 30 Tage zählen ab Lieferung. Bei einer Lieferung letzte Woche läuft die Frist noch."],["Return window","Rückgabefrist"]],
      [["Condition","Zustand"],["Can I send back shoes I wore outside?","Kann ich draußen getragene Schuhe zurückgeben?"],["The standard policy covers unused items. Ask the store to review the condition before sending them back.","Die Standardregel gilt für unbenutzte Ware. Kläre den Zustand vor dem Versand mit dem Shop."],["Item condition","Artikelzustand"]],
      [["First step","Erster Schritt"],["Where do I request a return?","Wo melde ich die Rückgabe an?"],["Reply to your order confirmation and name the item you want to return.","Antworte auf die Bestellbestätigung und nenne den Artikel, den du zurückgeben möchtest."],["Return instructions","Rückgabeanleitung"]],
    ],
  },
  "damaged-items": {
    heading: ["Reporting a damaged item","Einen Schaden melden"],
    topics: [
      [["First contact","Kontakt"],["Where do I report a cracked mug?","Wo melde ich eine gesprungene Tasse?"],["Reply to your confirmation email so the store can match the report to your order.","Antworte auf die Bestellbestätigung. So kann der Shop die Meldung deiner Bestellung zuordnen."],["Contact guide","Kontaktweg"]],
      [["Details","Angaben"],["Only one mug in the set broke. What should I include?","Nur eine Tasse ist kaputt. Was soll ich angeben?"],["Mention the set name, the number of damaged pieces and what you noticed when you opened the box.","Nenne das Set, die Anzahl beschädigter Teile und den Schaden beim Auspacken."],["Damage report","Schadensmeldung"]],
      [["Replacement","Ersatz"],["Can you send another one today?","Kann ich heute Ersatz bekommen?"],["The store needs to review the damage and check availability before confirming a replacement.","Der Shop muss den Schaden und den Bestand prüfen, bevor er Ersatz zusagt."],["Replacement policy","Ersatzregeln"]],
    ],
    faq: [
      ["Do shoppers need to upload photos here?","No. Keep personal details out of the demo. The store can request photos through its own contact channel.","Müssen Kunden hier Fotos hochladen?","Nein. Nutze keine persönlichen Daten in der Demo. Der Shop kann Fotos über seinen eigenen Kontaktweg anfordern."],
      ["Can the demo open a claim?","No. It explains how to contact the store. It cannot submit a claim or authorize a refund.","Kann die Demo eine Reklamation anlegen?","Nein. Sie erklärt den Kontaktweg, kann aber keine Reklamation einreichen oder Erstattung freigeben."],
    ],
  },
  "customer-service": {
    heading: ["When shoppers need a person","Wann Kunden persönliche Hilfe brauchen"],
    topics: [
      [["Contact","Kontakt"],["How do I reach someone about an order?","Wie erreiche ich jemanden zu meiner Bestellung?"],["Reply to the confirmation email. Include your question in the same thread so the store has the order details.","Antworte direkt auf die Bestellbestätigung. So hat der Shop die Bestelldaten bei deiner Frage zur Hand."],["Contact options","Kontaktwege"]],
      [["Missing email","E-Mail fehlt"],["I never got a confirmation. What now?","Meine Bestätigung fehlt. Was nun?"],["Check your spam folder first. If it’s missing, use the store’s contact form and mention when you ordered.","Schau zuerst im Spamordner nach. Nutze sonst das Kontaktformular des Shops und nenne das Bestelldatum."],["Order emails","Bestellmails"]],
      [["Cancellation","Stornierung"],["Can you cancel one of my orders?","Kannst du eine Bestellung stornieren?"],["Contact the store with the order number you want to cancel. The store will check whether dispatch has started.","Nenne dem Shop die Nummer der betroffenen Bestellung. Der Shop prüft, ob der Versand schon begonnen hat."],["Cancellation policy","Stornoregeln"]],
    ],
    faq: [
      ["Who responds to an order-specific question?","The merchant or their existing support team. Shopreply does not provide staff to handle orders.","Wer beantwortet Fragen zu einer Bestellung?","Der Händler oder sein Kundenservice. Shopreply stellt kein Personal zur Bestellbearbeitung bereit."],
      ["Does the demo forward messages?","No. It can suggest a contact channel, but the shopper sends the message directly to the store.","Leitet die Demo Nachrichten weiter?","Nein. Sie kann einen Kontaktweg nennen. Kunden schreiben selbst an den Shop."],
    ],
  },
};

export default function ServiceGuide({ slug, solution }) {
  const { german, t } = useLandingLanguage();
  const lang = german ? 1 : 0;
  const data = cases[slug];
  const entry = solution ? null : directory[slug === "customer-service" ? "teams" : "use-cases"].find(item => item.slug === slug)[german ? "de" : "en"];
  const title = solution ? t(solution.title) : slug === "customer-service"
    ? ["When a question needs a closer look","Wenn eine Frage genauer geprüft werden muss"][lang]
    : ["Help shoppers report damaged items","Schäden einfach melden"][lang];
  const intro = solution ? t(solution.description) : entry[1] + ".";
  const example = solution ? [t(solution.question), t(solution.reply)] : entry.slice(2,4);
  const questions = solution ? solution.policy.map(([,detail],i) => ({
    id: slug + i, question: data.prompts[i][lang], answer: t(detail)
  })) : data.faq.map((row,i) => ({id: slug + i, question: row[lang*2], answer: row[lang*2+1]}));
  if (solution) questions.push({id:"demo",question:["What can I test today?","Was kann ich heute testen?"][lang],answer:t(solution.planned)});
  return <>
    <SolutionHero slug={slug} title={title} intro={intro} example={example}
      demoQuestion={slug === "customer-service" ? undefined : solution?.question ?? example[0]}/>
    <QuestionExplorer title={data.heading[lang]} topics={data.topics.map(row => row.map(pair => pair[lang]))}/>
    <SolutionSections slug={slug}/>
    <FAQ items={questions} defaultOpenId={questions[0].id} subtitle={solution ? t(solution.label) : entry[0]}/>
  </>;
}
