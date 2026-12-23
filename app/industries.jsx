"use client";

import { ArrowUpRight, Shirt, Armchair, Droplet, Headphones, Bike, Coffee, Gem, PawPrint } from "lucide-react";
import { useLandingLanguage } from "./landing-language";
import styles from "./industries.module.css";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import StoreIllustration from "./store-illustration";
import { industries } from "./solutions/store-links";

const examples = [
  ["fashion", "ink", "Fashion & Apparel", "Mode & Bekleidung", "Can I exchange a sale item for a different size?", "Kann ich reduzierte Ware gegen eine andere Größe tauschen?", "Explain which sale items qualify for a size exchange.", "Die Umtauschregeln für reduzierte Artikel erklären."],
  ["home", "lavender", "Home & Living", "Wohnen & Möbel", "Will you bring my sofa upstairs?", "Wird mein Sofa bis in die Wohnung geliefert?", "Clarify where standard delivery ends and when extra fees apply.", "Den Lieferort und mögliche Zusatzkosten erklären."],
  ["beauty", "slate", "Beauty & Skincare", "Kosmetik & Pflege", "Can I return a sealed serum?", "Kann ich ein versiegeltes Serum zurückgeben?", "Explain how the hygiene seal affects returns.", "Erklären, wann das Hygienesiegel für die Rückgabe wichtig ist."],
  ["electronics", "electronics", "Electronics", "Elektronik", "Does this headset work with my console?", "Passt das Headset zu meiner Konsole?", "List compatible models from the product specifications.", "Kompatible Modelle aus den Produktdaten nennen."],
  ["sports", "sports", "Sports & Outdoors", "Sport & Outdoor", "Which bike frame fits my height?", "Welche Rahmenhöhe passt zu meiner Größe?", "Point to the right size range in the manufacturer’s chart.", "Den passenden Bereich in der Größentabelle zeigen."],
  ["food", "coffee", "Food & Drink", "Essen & Getränke", "Can I get this coffee ground for espresso?", "Gibt es diesen Kaffee auch für Espresso gemahlen?", "Show the available grind options and where to select them.", "Verfügbare Mahlgrade und die Auswahl im Shop zeigen."],
  ["jewelry", "jewelry", "Jewelry & Accessories", "Schmuck & Accessoires", "How long does engraving take?", "Wie lange dauert eine Gravur?", "Explain how personalization changes the dispatch date.", "Erklären, wie sich eine Gravur auf den Versandtermin auswirkt."],
  ["pets", "pets", "Pet Supplies", "Tierbedarf", "How do I measure my dog for a harness?", "Wie messe ich meinen Hund für ein Geschirr?", "Walk through the measurements in the store’s fitting guide.", "Die Messschritte aus der Größenberatung erklären."],
];

export function IndustryExample() {
  const { german } = useLandingLanguage();
  const id = useSearchParams().get("industry");
  const item = examples.find(([slug]) => slug === id);
  if (!item) return null;
  const [, tone, en, de, question, frage, help, hilfe] = item;
  return <section className={styles.example}>
    <div className={styles.art}><StoreIllustration tone={tone}/></div>
    <div>
      <strong>{german ? de : en}</strong>
      <h2>{german ? frage : question}</h2>
      <p>{german ? "So könnte Shopreply helfen" : "How Shopreply could help"}</p>
      {german ? hilfe : help}
    </div>
  </section>;
}

const cards = {
  fashion: [Shirt, "Sizing & returns", "Größen & Retouren"],
  home: [Armchair, "Materials & delivery", "Materialien & Lieferung"],
  beauty: [Droplet, "Ingredients & routines", "Inhaltsstoffe & Pflege"],
  electronics: [Headphones, "Specs & compatibility", "Technik & Kompatibilität"],
  sports: [Bike, "Equipment & fit", "Ausrüstung & Passform"],
  food: [Coffee, "Ingredients & allergens", "Zutaten & Allergene"],
  jewelry: [Gem, "Sizing & product care", "Größen & Pflege"],
  pets: [PawPrint, "Products & pet care", "Produkte & Tierpflege"],
};

export default function Industries() {
  const { german } = useLandingLanguage();
  return (
    <section className={styles.section} aria-labelledby="industries">
      <h2 id="industries">{german ? "Shopreply für deine Branche" : "Shopreply for your industry"}</h2>
      <div className={styles.grid}>
        {examples.map(([slug, , en, de]) => {
          const [Icon, subtitle, translation] = cards[slug];
          return (
            <Link key={slug} href={industries.find(item => item.slug === slug)?.href ?? "/customers?industry=" + slug} className={styles.card}>
              <span className={styles.icons} aria-hidden="true">
                <ArrowUpRight size={16}/>
                <Icon size={22}/>
              </span>
              <strong>{german ? de : en}</strong>
              <span>{german ? translation : subtitle}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
