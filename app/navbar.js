"use client";

import { ArrowRight, BookOpen, ChevronDown, Globe, Mail, Menu, MessageSquare, PackageSearch, RotateCcw, SlidersHorizontal, Truck, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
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
      { label: "Product overview", de: "Produktübersicht", hint: "See what Shopreply handles", deHint: "Den Funktionsumfang von Shopreply ansehen", href: "/#overview", Icon: BookOpen },
      { label: "Interactive demo", de: "Interaktive Demo", hint: "Ask a question as a shopper", deHint: "Eine Kundenfrage ausprobieren", href: "/#demo", Icon: MessageSquare },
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
      { label: "How it works", de: "So funktioniert es", hint: "Preview the four setup steps", deHint: "Die vier Schritte zur Einrichtung ansehen", href: "/#getting-started", Icon: BookOpen },
      { label: "FAQ", de: "Häufige Fragen", hint: "Answers about the demo and integrations", deHint: "Antworten zur Demo und zu Integrationen", href: "/#faq", Icon: MessageSquare },
      { label: "Integrations", de: "Integrationen", hint: "Explore planned connections", deHint: "Geplante Anbindungen ansehen", href: "/#integrations", Icon: Mail },
    ],
  },
];

const featured = {
  Product: { label: "Try a shopper conversation", de: "Eine Kundenanfrage testen", hint: "See how Shopreply answers using store policies.", deHint: "So antwortet Shopreply anhand deiner Shop-Richtlinien.", href: "/#demo", Icon: MessageSquare },
  Solutions: { label: "Test a store policy", de: "Eine Shop-Richtlinie testen", hint: "Edit a sample answer and see the reply change.", deHint: "Eine Beispielantwort ändern und das Ergebnis sehen.", href: "/demo#demo-answers", Icon: SlidersHorizontal },
  Resources: { label: "Join the waitlist", de: "Auf die Warteliste", hint: "Get notified when early access opens.", deHint: "Lass dich benachrichtigen, sobald der Frühzugang startet.", href: "/#waitlist", Icon: Mail },
};

function localizeLink({ label, de, hint, deHint, href, Icon }, german) {
  return { label: german ? de : label, description: german ? deHint : hint, href, Icon };
}

export function Navbar() {
  const { german, setGerman } = useLandingLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggle = useRef(null);

  function openAnswerEditor(href) {
    if (href === "/demo#demo-answers" && window.location.pathname === "/demo") {
      document.getElementById("demo-answers")?.setAttribute("open", "");
    }
  }

  function navigateMobile(href) {
    openAnswerEditor(href);
    setMobileOpen(false);
  }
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
  const languageControl = (
<div className="nav-language" role="group" aria-label={german ? "Sprache" : "Language"}>
          <Globe size={15} aria-hidden="true"/>
          <button type="button" aria-label="English" aria-pressed={!german} onClick={() => setGerman(false)}>EN</button>
          <span aria-hidden="true">/</span>
          <button type="button" aria-label="Deutsch" aria-pressed={german} onClick={() => setGerman(true)}>DE</button>
        </div>
  );
  return <header className="site-header sticky top-0" lang={german ? "de" : "en"} onKeyDown={event => {
    if (event.key === "Escape" && mobileOpen) {
      setMobileOpen(false);
      mobileToggle.current?.focus();
    }
  }}>
    <div className="nav">
      <Brand/>
      <div className="mobile-nav-controls">
        {languageControl}
        <button ref={mobileToggle} className="mobile-nav-toggle" type="button" aria-controls="mobile-nav-panel" aria-expanded={mobileOpen} aria-label={mobileOpen ? (german ? "Menü schließen" : "Close menu") : (german ? "Menü öffnen" : "Open menu")} onClick={() => setMobileOpen(open => !open)}>
          {mobileOpen ? <X size={21} aria-hidden="true"/> : <Menu size={21} aria-hidden="true"/>}
        </button>
      </div>
      <nav className="mobile-nav-panel" id="mobile-nav-panel" aria-label={german ? "Mobile Navigation" : "Mobile navigation"} hidden={!mobileOpen}>
        {items.map(item => item.links ? (
          <details key={item.id} name="mobile-navigation">
            <summary>{item.label}<ChevronDown size={16} aria-hidden="true"/></summary>
            {item.links.map(link => <Link key={link.href} href={link.href} onClick={() => navigateMobile(link.href)}><link.Icon size={16} aria-hidden="true"/>{link.label}</Link>)}
          </details>
        ) : <Link key={item.id} href={item.href} onClick={() => navigateMobile(item.href)}>{item.label}</Link>)}
        <Link className="primary mobile-nav-cta" href="/#waitlist" onClick={() => navigateMobile("/#waitlist")}>
          {german ? "Frühzugang sichern" : "Get early access"} <ArrowRight size={16} aria-hidden="true"/>
        </Link>
      </nav>
      <DropdownNavigation
        items={items}
        label={german ? "Hauptnavigation" : "Main navigation"}
        onNavigate={openAnswerEditor}
      />
      <div className="nav-actions">
        {languageControl}
        <button className="nav-sign-in text-neutral-700 hover:text-black" type="button" disabled>{german ? "Anmelden" : "Sign in"}</button>
        <Link className="outline nav-demo" href="/#demo">{german ? "Demo ansehen" : "Get a demo"}</Link>
        <Link className="primary" href="/#waitlist">{german ? "Frühzugang sichern" : "Get early access"} <ArrowRight size={15} aria-hidden="true"/></Link>
      </div>
    </div>
  </header>;
}

