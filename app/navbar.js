"use client";

import { ArrowRight, BookOpen, Globe, Mail, MessageSquare, PackageSearch, RotateCcw, SlidersHorizontal, Truck } from "lucide-react";
import Link from "next/link";
import { DropdownNavigation } from "../components/ui/dropdown-navigation";
import { useLandingLanguage } from "./landing-language";

export function Brand() {
  return (
    <Link className="brand" href="/">
      <span className="brand-icon" aria-hidden="true"><MessageSquare size={19} strokeWidth={2.8}/></span>
      <span>Shopreply</span>
    </Link>
  );
}

const navigation = [
  {
    title: "Product", german: "Produkt",
    items: [
      { label: "Product overview", de: "Produktübersicht", hint: "See what Shopreply handles", deHint: "Den Funktionsumfang von Shopreply ansehen", href: "/product", Icon: BookOpen },
      { label: "Interactive demo", de: "Interaktive Demo", hint: "Ask a question as a shopper", deHint: "Eine Kundenfrage ausprobieren", href: "/demo", Icon: MessageSquare },
      { label: "Customize answers", de: "Antworten anpassen", hint: "Try your own store policies", deHint: "Eigene Shop-Richtlinien testen", href: "/demo#demo-answers", Icon: SlidersHorizontal },
    ],
  },
  {
    title: "Solutions", german: "Lösungen",
    items: [
      { label: "Shipping", de: "Versand", hint: "Delivery times and shipping fees", deHint: "Lieferzeiten und Versandkosten", href: "/solutions/shipping", Icon: Truck },
      { label: "Returns", de: "Retouren", hint: "Return windows and eligibility", deHint: "Rückgabefristen und Bedingungen", href: "/solutions/returns", Icon: RotateCcw },
      { label: "Order tracking", de: "Sendungsverfolgung", hint: "Help shoppers find their orders", deHint: "Kunden beim Verfolgen ihrer Bestellungen helfen", href: "/solutions/order-tracking", Icon: PackageSearch },
    ],
  },
  {
    title: "Resources", german: "Ressourcen",
    items: [
      { label: "How it works", de: "So funktioniert es", hint: "See what the demo can answer", deHint: "Sehen, welche Fragen die Demo beantwortet", href: "/resources", Icon: BookOpen },
      { label: "FAQ", de: "Häufige Fragen", hint: "Answers about the demo and integrations", deHint: "Antworten zur Demo und zu Integrationen", href: "/resources#faq", Icon: MessageSquare },
      { label: "Beta waitlist", de: "Beta-Warteliste", hint: "Request early access", deHint: "Frühzugang anfragen", href: "/#waitlist", Icon: Mail },
    ],
  },
];

const featured = {
  Product: { label: "Try a shopper conversation", de: "Eine Kundenanfrage testen", hint: "See how Shopreply answers using store policies.", deHint: "So antwortet Shopreply anhand deiner Shop-Richtlinien.", href: "/demo", Icon: MessageSquare },
  Solutions: { label: "Test a store policy", de: "Eine Shop-Richtlinie testen", hint: "Edit a sample answer and see the reply change.", deHint: "Eine Beispielantwort ändern und das Ergebnis sehen.", href: "/demo#demo-answers", Icon: SlidersHorizontal },
  Resources: { label: "Join the beta", de: "An der Beta teilnehmen", hint: "Get notified when early access opens.", deHint: "Lass dich benachrichtigen, sobald der Frühzugang startet.", href: "/#waitlist", Icon: Mail },
};

function localizeLink({ label, de, hint, deHint, href, Icon }, german) {
  return { label: german ? de : label, description: german ? deHint : hint, href, Icon };
}

export function Navbar() {
  const { german, setGerman } = useLandingLanguage();
  const items = navigation.map(({ title, german: translatedTitle, items }) => ({
    id: title.toLowerCase(),
    label: german ? translatedTitle : title,
    links: items.map(item => localizeLink(item, german)),
    featured: localizeLink(featured[title], german),
  }));
  items.push(
    { id: "customers", label: german ? "Kunden" : "Customers", href: "/customers" },
    { id: "pricing", label: german ? "Preise" : "Pricing", href: "/pricing" },
  );
  return <header className="site-header sticky top-0" lang={german ? "de" : "en"}>
    <div className="nav">
      <Brand/>
      <DropdownNavigation
        items={items}
        label={german ? "Hauptnavigation" : "Main navigation"}
        onNavigate={href => {
          if (href === "/demo#demo-answers" && window.location.pathname === "/demo") document.getElementById("demo-answers")?.setAttribute("open", "");
        }}
      />
      <div className="nav-actions">
        <div className="nav-language" role="group" aria-label={german ? "Sprache" : "Language"}>
          <Globe size={15} aria-hidden="true"/>
          <button type="button" aria-label="English" aria-pressed={!german} onClick={() => setGerman(false)}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" aria-label="Deutsch" aria-pressed={german} onClick={() => setGerman(true)}>DE</button>
        </div>
        <button className="nav-sign-in text-slate-700 hover:text-black" type="button" disabled>{german ? "Anmelden" : "Sign in"}</button>
        <Link className="outline nav-demo" href="/demo">{german ? "Demo ansehen" : "Get a demo"}</Link>
        <Link className="primary" href="/#waitlist">{german ? "Frühzugang sichern" : "Get early access"} <ArrowRight size={15} aria-hidden="true"/></Link>
      </div>
    </div>
  </header>;
}

