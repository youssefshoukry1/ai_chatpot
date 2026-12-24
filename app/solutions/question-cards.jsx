import { useState } from "react";
import {
  Ruler, Shirt, Repeat2, Scissors, Truck, ShoppingBag, Armchair, Layers, Wrench,
  DoorOpen, Palette, Droplet, FlaskConical, Sparkles, Gift, Package, Plug,
  Monitor, Headphones, ShieldCheck, Battery, Cable, MapPin, Wallet, Clock,
  Landmark, RotateCcw, Tag, Camera, Box, Mail, FileText, CalendarDays, Phone,
  BookOpen, MessageSquare, Receipt, Plus, Newspaper, Archive, Lock, User, Bell,
} from "lucide-react";
import { questions, replies } from "./customer-questions";
import s from "./extras.module.css";

const visuals = {
  fashion: [Ruler, Shirt, Repeat2, Scissors, ShoppingBag, Truck],
  home: [Ruler, Layers, Wrench, Truck, DoorOpen, Palette],
  beauty: [FlaskConical, Sparkles, Droplet, Gift, Package, CalendarDays],
  electronics: [Cable, Monitor, Headphones, ShieldCheck, Battery, Plug],
  shipping: [MapPin, Wallet, Clock, Truck, Package, CalendarDays],
  returns: [CalendarDays, Shirt, Tag, Wallet, Repeat2, Gift],
  "damaged-items": [Clock, Camera, Box, Repeat2, Receipt, Mail],
  "customer-service": [Receipt, Clock, Camera, MessageSquare, User, Mail],
  "media-publishing": [Newspaper, User, Archive, Lock, Bell, Truck],
  "finance-insurance": [Landmark, FileText, Lock, Mail, Clock, Phone],
};

function examples(id, t) {
  const card = (en, de, q, frage, a, antwort) => [t(en,de), t(q,frage), t(a,antwort)];
  switch (id) {
    case "fashion": return [
      card("Product details","Produktdetails","Is the jacket lined?","Ist die Jacke gefüttert?","The body has a cotton lining. The sleeves are unlined.","Der Rumpf hat ein Baumwollfutter, die Ärmel sind ungefüttert."),
      card("Product selection","Produktauswahl","Which cut leaves room for a sweater?","Welcher Schnitt lässt Platz für einen Pulli?","Try the relaxed cut. It has more room across the shoulders.","Der lockere Schnitt bietet mehr Platz an den Schultern."),
      card("Shipping","Versand","Will my preorder delay the rest of my order?","Verzögert die Vorbestellung den Versand?","In-stock pieces ship separately as soon as they’re ready.","Lagerware wird separat verschickt, sobald sie bereit ist.")
    ];
    case "home": return [
      card("Delivery","Lieferung","Will you bring it upstairs?","Tragt ihr es nach oben?","Choose room delivery and specify your floor.","Wähle die Zimmerlieferung und gib die Etage an."),
      card("Access","Zugang","Can I remove the sofa legs?","Sind die Sofabeine abnehmbar?","Yes, the legs arrive packed separately.","Ja, die Beine sind separat verpackt."),
      card("Swatches","Stoffproben","Can I see the fabric first?","Kann ich den Stoff vorher sehen?","Select a swatch on the fabric page.","Wähle eine Probe auf der Stoffseite aus.")
    ];
    case "beauty": return [
      card("Samples","Proben","Can I try the cream first?","Kann ich die Creme testen?","Select a sachet in the cart while supplies last.","Wähle im Warenkorb eine Probe, solange der Vorrat reicht."),
      card("Refills","Nachfüllpackungen","Does the refill fit the travel bottle?","Passt die Nachfüllung in die Reisegröße?","It fits only the 100 ml bottle.","Sie passt nur in die 100-ml-Flasche."),
      card("Shelf life","Haltbarkeit","Where is the expiry date?","Wo steht das Ablaufdatum?","Check the base of the carton beside the batch code.","Unten auf der Packung neben der Chargennummer.")
    ];
    case "electronics": return [
      card("Warranty","Garantie","What do I need for a repair request?","Was brauche ich für eine Reparaturanfrage?","Include your receipt and the device serial number.","Füge den Beleg und die Seriennummer bei."),
      card("Battery life","Akkulaufzeit","How long does one charge last?","Wie lange hält der Akku?","The manual lists up to eight hours of playback.","Laut Anleitung bis zu acht Stunden Wiedergabe."),
      card("Accessories","Zubehör","Is a wall charger included?","Ist ein Netzteil dabei?","The box includes a cable but no wall adapter.","Ein Kabel liegt bei, ein Netzteil nicht.")
    ];
    case "shipping": return [
      card("Free delivery","Gratisversand","Do discounts affect free shipping?","Zählen Rabatte beim Gratisversand?","The order must exceed $75 after discounts.","Nach Abzug der Rabatte muss der Warenwert über 75 $ liegen."),
      card("Split shipments","Teillieferungen","Why did I receive only one item?","Warum kam nur ein Artikel an?","Items from different warehouses may arrive separately.","Artikel aus verschiedenen Lagern können getrennt ankommen."),
      card("Delivery times","Lieferzeiten","How long does standard delivery take?","Wie lange dauert der Standardversand?","Allow 3–5 business days after dispatch.","Rechne mit 3–5 Werktagen ab Versand.")
    ];
    case "returns": return [
      card("Refunds","Erstattung","Where will my refund go?","Wohin geht die Erstattung?","It goes back to your original payment method.","Die Erstattung erfolgt über das ursprüngliche Zahlungsmittel."),
      card("Exchanges","Umtausch","Can I request another size?","Kann ich eine andere Größe anfordern?","Select exchange in the portal to see available sizes.","Wähle Umtausch im Portal, um verfügbare Größen zu sehen."),
      card("Gifts","Geschenke","Can I return a gift?","Kann ich ein Geschenk zurückgeben?","Use the code on the gift receipt.","Nutze den Code auf dem Geschenkbeleg.")
    ];
    case "damaged-items": return [
      card("Replacements","Ersatz","Will you send another item?","Bekomme ich Ersatz?","The store reviews the damage before approving a replacement.","Der Shop prüft den Schaden vor der Freigabe."),
      card("Proof of purchase","Kaufnachweis","Where is my order number?","Wo steht die Bestellnummer?","Look at the top of your confirmation email.","Oben in der Bestellbestätigung."),
      card("Reporting damage","Schaden melden","Where do I send the photos?","Wohin schicke ich die Fotos?","Attach them in a reply to the order email.","Hänge sie an deine Antwort auf die Bestellmail an.")
    ];
    case "media-publishing": return [
      card("Digital access","Digitalzugang","Why is the issue locked?","Warum ist die Ausgabe gesperrt?","Sign in with the address used for your subscription.","Melde dich mit der E-Mail-Adresse deines Abos an."),
      card("Newsletters","Newsletter","Can I stop the daily briefing?","Kann ich den Tagesbericht abbestellen?","Turn it off in newsletter preferences.","Deaktiviere ihn in den Newsletter-Einstellungen."),
      card("Print delivery","Zustellung","Can I pause delivery during vacation?","Kann ich im Urlaub pausieren?","Enter your travel dates under Delivery breaks.","Trage deine Reisedaten unter Lieferpause ein.")
    ];
    case "customer-service": return [
      card("Complaints","Reklamationen","How do I report a missing part?","Wie melde ich ein fehlendes Teil?","Send the item name and part number through the contact form.","Sende Artikelname und Teilenummer über das Kontaktformular."),
      card("Account access","Kontozugang","How do I reset my password?","Wie setze ich mein Passwort zurück?","Select Forgot password on the sign-in page.","Wähle Passwort vergessen auf der Anmeldeseite."),
      card("Order changes","Bestelländerungen","Can I change my order?","Kann ich meine Bestellung ändern?","Reply to the confirmation email before dispatch for review.","Antworte vor Versand auf die Bestellmail, damit der Shop die Änderung prüfen kann.")
    ];
    default: return [
      card("Written requests","Anfragen","How do I submit a request?","Wie stelle ich eine Anfrage?","Choose your topic in the contact form.","Wähle dein Thema im Kontaktformular."),
      card("Response times","Antwortzeiten","When should I expect a reply?","Wann bekomme ich eine Antwort?","The team replies within two business days.","Das Team antwortet innerhalb von zwei Werktagen."),
      card("Callbacks","Rückruf","Can someone call me back?","Kann mich jemand zurückrufen?","Choose callback and enter a time slot.","Wähle Rückruf und gib ein Zeitfenster an.")
    ];
  }
}

export default function CustomerQuestions({ slug, topics, german, t }) {
  const [active, select] = useState(null);
  const id = Object.hasOwn(questions, slug) ? slug : "customer-service";
  const lang = german ? 1 : 0;
  const icons = visuals[id] ?? [BookOpen, FileText, MessageSquare, Mail, Clock, Phone];
  const cards = questions[id].map((pair,i) => [topics[i], pair[lang], replies[id][i][lang]]);
  if (id === "fashion") {
    cards[0][0] = t("Size & fit","Größe & Passform");
    cards[2][0] = t("Returns & exchanges","Rückgabe & Umtausch");
  }
  cards.push(...examples(id,t));
  return <section className={s.intents} id="customer-questions" aria-labelledby="questions-title">
    <div className={s.wrap}>
      <h2 id="questions-title">{id === "fashion" ? t("Common questions in fashion retail","Häufige Fragen im Modehandel") : t("Common customer questions","Häufige Kundenfragen")}</h2>
      <p>{t("Choose a topic to see a sample question and reply. All examples are fictional.", "Wähle ein Thema für eine Beispielfrage mit Antwort. Alle Beispiele sind fiktiv.")}</p>
      <div className={s.cards}>
        {cards.map(([label,question,answer],i) => {
          const Icon = icons[i];
          const expanded = active === i;
          return <div key={i} className={s.card}>
            <button type="button" aria-expanded={expanded} aria-controls={"example-"+i} onClick={()=>select(expanded ? null : i)}>
              <Plus className={s.plus} size={17} aria-hidden="true"/>
              <span><Icon size={25} strokeWidth={1.7} aria-hidden="true"/></span>{label}
            </button>
            <div id={"example-"+i} hidden={!expanded} className={s.sample}>
              <strong>{question}</strong><p>{answer}</p>
            </div>
          </div>;
        })}
      </div>
    </div>
  </section>;
}
