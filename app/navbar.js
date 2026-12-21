"use client";

import { ArrowRight, BookOpen, ChevronDown, Globe, Headphones, Mail, Menu, MessageSquare, PackageSearch, RotateCcw, ShieldCheck, SlidersHorizontal, Truck, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { DropdownNavigation, MenuLink } from "../components/ui/dropdown-navigation";
import { useLandingLanguage } from "./landing-language";
import { SolutionMenu } from "./solutions/solution-menu";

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
    title: "Platform", german: "Plattform",
    items: [
      { label: "Product Overview", de: "Produktübersicht", hint: "Explore the support preview", deHint: "Support-Vorschau entdecken", href: "/#overview", Icon: BookOpen },
      { label: "Integrations", de: "Integrationen", hint: "See planned connections", deHint: "Geplante Anbindungen ansehen", href: "/#integrations", Icon: Mail },
      { label: "Knowledge Base", de: "Wissensdatenbank", hint: "Preview store policies and replies", deHint: "Shop-Regeln und Antworten ansehen", href: "/#returns", Icon: SlidersHorizontal },
      { label: "Human Handoff", de: "Teamübergabe", hint: "Preview cases for your team", deHint: "Beispielfälle für dein Team ansehen", href: "/#handoff", Icon: Headphones },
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
    title: "Why Shopreply", german: "Warum Shopreply",
    items: [
      { label: "Use Cases", de: "Anwendungsfälle", hint: "Explore support for your industry", deHint: "Kundenservice für deine Branche", href: "/customers", Icon: PackageSearch },
      { label: "How it works", de: "So funktioniert es", hint: "See how Shopreply uses store policies", deHint: "So nutzt Shopreply deine Shop-Regeln", href: "/product", Icon: BookOpen },
    ],
  },
  {
    title: "Resources", german: "Ressourcen",
    items: [
      { label: "Getting Started", de: "Erste Schritte", hint: "Preview the four setup steps", deHint: "Die vier Schritte zur Einrichtung ansehen", href: "/#getting-started", Icon: BookOpen },
      { label: "FAQ", de: "Häufige Fragen", hint: "Answers about the demo and integrations", deHint: "Antworten zur Demo und zu Integrationen", href: "/#faq", Icon: MessageSquare },
      { label: "Security & Privacy", de: "Sicherheit & Datenschutz", hint: "How demo and waitlist data are handled", deHint: "Daten in Demo und Warteliste", href: "/#security-privacy", Icon: ShieldCheck },
    ],
  },
];

const featured = {
  Platform: { label: "Live Demo", de: "Live-Demo", hint: "Ask a sample store a question.", deHint: "Stelle einem Beispielshop eine Frage.", href: "/demo", Icon: MessageSquare },
  Solutions: { label: "Test a store policy", de: "Eine Shop-Richtlinie testen", hint: "See how store policies shape replies.", deHint: "Sieh, wie Shop-Regeln die Antworten bestimmen.", href: "/#policy-example-heading", Icon: SlidersHorizontal },
  "Why Shopreply": { label: "Get early access", de: "Frühzugang sichern", hint: "Join the Shopreply waitlist.", deHint: "Trag dich in die Warteliste ein.", href: "/#waitlist", Icon: Mail },
  Resources: { label: "Join the waitlist", de: "Auf die Warteliste", hint: "Get notified when early access opens.", deHint: "Lass dich benachrichtigen, sobald der Frühzugang startet.", href: "/#waitlist", Icon: Mail },
};

function localizeLink({ label, de, hint, deHint, href, Icon }, german) {
  return { label: german ? de : label, description: german ? deHint : hint, href, Icon };
}

export function Navbar() {
  const { german, setGerman } = useLandingLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileToggle = useRef(null);

  function navigateMobile() {
    setMobileOpen(false);
  }
  const items = navigation.map(({ title, german: translatedTitle, items }) => {
    const links = items.map(item => localizeLink(item, german));
    return {
      id: title.toLowerCase().replaceAll(" ", "-"),
      label: german ? translatedTitle : title,
      links,
      featured: localizeLink(featured[title], german),
      renderMenu: title === "Solutions" ? close => <SolutionMenu storeLinks={links} close={close}/> : undefined,
    };
  });
  items.push(
    { id: "pricing", label: german ? "Preise" : "Pricing", href: "/pricing" },
  );
  const languageControl = (
    <button className="nav-locale" type="button" onClick={() => setGerman(!german)}
      aria-label={german ? "Zu Englisch wechseln" : "Switch to German"}>
      <Globe size={16} aria-hidden="true"/>{german ? "DE" : "EN"}
    </button>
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
            {item.renderMenu ? item.renderMenu(navigateMobile) : [...item.links, item.featured].map(link => <MenuLink key={link.href} href={link.href} onClick={navigateMobile}><link.Icon size={16} aria-hidden="true"/>{link.label}</MenuLink>)}
          </details>
        ) : <Link key={item.id} href={item.href} onClick={navigateMobile}>{item.label}</Link>)}
        <Link className="primary mobile-nav-cta" href="/#handoff" onClick={navigateMobile}>
          {german ? "KI-Agent erstellen" : "Create AI agent"} <ArrowRight size={16} aria-hidden="true"/>
        </Link>
      </nav>
      <DropdownNavigation
        items={items}
        label={german ? "Hauptnavigation" : "Main navigation"}
      />
      <div className="nav-actions">
        <Link className="primary" href="/#handoff">{german ? "KI-Agent erstellen" : "Create AI agent"}</Link>
        {languageControl}
      </div>
    </div>
  </header>;
}

