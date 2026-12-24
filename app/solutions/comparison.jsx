"use client";

import Image from "next/image";
import { useState } from "react";
import { BookOpen, Check, Headphones, Package, Truck, Repeat2, Wallet, Camera, MessageSquare } from "lucide-react";
import s from "./comparison.module.css";

function choices(slug, topics, t) {
  switch (slug) {
    case "electronics": return [
      { image:"/comparison/headphones.webp", name:"Studio One", price:"$149", need:t("Long flights","Lange Flüge"),
        specs:[t("Over-ear","Ohrumschließend"),t("32 h battery","32 Std. Akkulaufzeit")],
        reason:t("With 32 hours on one charge, you can listen through a long flight without a charging break.", "Mit 32 Stunden Akkulaufzeit kannst du auf einem langen Flug ohne Ladepause Musik hören.") },
      { image:"/comparison/buds.webp", name:"Pocket Buds", price:"$89", need:t("Light travel","Wenig Gepäck"),
        specs:[t("In-ear with case","In-Ear mit Etui"),t("8 h battery","8 Std. Akkulaufzeit")],
        reason:t("The earbuds fit in a pocket and give you eight hours of listening before they go back in the case.", "Die Ohrhörer passen in die Hosentasche und spielen acht Stunden, bevor sie zurück ins Ladeetui müssen.") }
    ];
    case "fashion": return [
      { image:"/sample-jackets/ski-0.webp", name:"Summit Black", price:"$399", need:t("Extra warmth","Mehr Wärme"),
        specs:[t("Insulated","Gefüttert"),t("Regular fit","Normaler Schnitt")],
        reason:t("The padded lining adds warmth for colder days on the slopes.", "Die Wattierung wärmt dich an kalten Tagen auf der Piste.") },
      { image:"/sample-jackets/ski-4.webp", name:"Alpine Red", price:"$349", need:t("Room for layers","Platz für Schichten"),
        specs:[t("Light shell","Leichte Außenjacke"),t("Relaxed fit","Lockerer Schnitt")],
        reason:t("The relaxed cut leaves space for a fleece, so you can adjust your layers as the weather changes.", "Unter den lockeren Schnitt passt eine Fleecejacke, die du bei wärmerem Wetter ausziehen kannst.") }
    ];
    case "home": return [
      { image:"/comparison/chair.webp", name:"Linen Chair", price:"$249", need:t("Small spaces","Wenig Platz"),
        specs:[t("62 cm wide","62 cm breit"),t("Armless","Ohne Armlehnen")],
        reason:t("At 62 cm wide, this chair fits a narrow reading nook and leaves more space to walk past.", "Mit 62 cm Breite passt der Sessel in eine schmale Leseecke und lässt mehr Platz zum Durchgehen.") },
      { image:"/comparison/lounge.webp", name:"Lounge Set", price:"$429", need:t("Putting my feet up","Beine hochlegen"),
        specs:[t("94 cm wide","94 cm breit"),t("Footrest included","Mit Fußhocker")],
        reason:t("The matching footrest lets you stretch out. Allow extra floor space in front of the chair.", "Mit dem Hocker kannst du die Beine hochlegen. Plane dafür Platz vor dem Sessel ein.") }
    ];
    case "beauty": return [
      { image:"/comparison/serum.webp", name:"Silk Serum", price:"$29", need:t("Light texture","Leichte Textur"),
        specs:["30 ml",t("Fluid serum","Flüssiges Serum")],
        reason:t("The fluid texture spreads in a thin layer if you prefer a lighter finish.", "Das flüssige Serum lässt sich dünn verteilen und fühlt sich leicht an.") },
      { image:"/comparison/cream.webp", name:"Cloud Cream", price:"$36", need:t("Rich texture","Reichhaltige Textur"),
        specs:["50 ml",t("Thick cream","Feste Creme")],
        reason:t("The cream has a thicker consistency and a richer finish than the serum.", "Die Creme ist fester als das Serum und fühlt sich reichhaltiger an.") }
    ];
    case "shipping": return [
      { Icon:Package, name:t("Standard delivery","Standardversand"), need:t("Lower cost","Kosten sparen"), specs:[t("3–5 business days","3–5 Werktage"),t("Free over $75","Gratis über 75 $")], reason:t("For an $80 order, standard delivery is free if you can wait up to five business days.", "Bei einer Bestellung über 80 $ ist der Standardversand gratis, wenn du bis zu fünf Werktage warten kannst.") },
      { Icon:Truck, name:t("Express delivery","Expressversand"), need:t("Faster delivery","Schneller Versand"), specs:[t("1–2 business days","1–2 Werktage"),t("$12 flat fee","12 $ pauschal")], reason:t("Express has the shorter delivery estimate. The $12 fee still applies above $75.", "Express hat die kürzere Lieferzeit. Die Gebühr von 12 $ gilt auch über 75 $.") }
    ];
    case "returns": return [
      { Icon:Repeat2, name:t("Exchange","Umtausch"), need:t("Another size","Andere Größe"), specs:[t("Same style","Gleiches Modell"),t("Subject to stock","Je nach Bestand")], reason:t("Pick an exchange to keep the style. Check the returns portal for the size you need.", "Wähle Umtausch, um das Modell zu behalten. Prüfe die Größen im Retourenportal.") },
      { Icon:Wallet, name:t("Refund","Erstattung"), need:t("Money back","Geld zurück"), specs:[t("Unused items","Unbenutzte Ware"),t("Original payment method","Ursprüngliches Zahlungsmittel")], reason:t("Request a refund within 30 days of delivery. The store checks the item before issuing payment.", "Beantrage die Erstattung innerhalb von 30 Tagen nach Lieferung. Der Shop prüft zuerst die Ware.") }
    ];
    case "damaged-items": return [
      { Icon:Camera, name:t("Damage report","Schadensmeldung"), need:t("First report","Schaden melden"), specs:[t("Order number","Bestellnummer"),t("Photos of the damage","Schadensfotos")], reason:t("Reply to your order confirmation with a close-up and a photo of the packaging.", "Antworte auf die Bestellbestätigung mit einer Nahaufnahme und einem Bild der Verpackung.") },
      { Icon:MessageSquare, name:t("Follow-up","Rückfrage"), need:t("Already reported","Schon gemeldet"), specs:[t("Existing email thread","Bisheriger E-Mail-Verlauf"),t("Case number","Fallnummer")], reason:t("Reply in the same thread with your case number so the team can find the original photos.", "Antworte im selben Verlauf mit deiner Fallnummer, damit das Team die Fotos findet.") }
    ];
    default: return [
      { Icon:BookOpen, name:t("Published guides","Öffentliche Hinweise"), need:t("General question","Allgemeine Frage"), specs:topics.slice(0,2), reason:t("Start with the published information if your question doesn’t require anyone to look up your account.", "Nutze die veröffentlichten Hinweise, wenn für deine Frage kein Kontozugriff nötig ist.") },
      { Icon:Headphones, name:t("Personal support","Persönliche Hilfe"), need:t("Individual request","Einzelfall"), specs:[topics[4],t("Individual review","Persönliche Prüfung")], reason:t("Contact the team directly for decisions that depend on your individual circumstances.", "Wende dich direkt an das Team, wenn die Entscheidung von deiner persönlichen Situation abhängt.") }
    ];
  }
}

export default function Comparison({ slug, topics, t }) {
  const [selected, select] = useState(0);
  const options = choices(slug, topics, t);
  const pick = options[selected];
  return <section id="comparison" className={s.section} aria-labelledby="compare-title">
    <div className={s.wrap}>
      <div>
        <small>{t("Illustrative example","Fiktives Beispiel")}</small>
        <h2 id="compare-title">{pick.image ? t("Which one fits your needs?", "Was passt besser zu dir?") : t("Which option fits your situation?", "Was passt zu deiner Situation?")}</h2>
        <div className={s.switches} role="group" aria-labelledby="compare-title">
          {options.map(({need},i)=><button type="button" key={i} aria-pressed={i===selected} onClick={()=>select(i)}>{need}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className={s.reply} key={selected}><strong>{pick.name}</strong><p>{pick.reason}</p></div>
        </div>
      </div>
      <div className={s.pair}>
        {options.map(({image,Icon,name,price,specs},i)=><article key={i} data-selected={i===selected}>
          <div className={s.visual}>
            {image ? <Image src={image} alt="" width={512} height={512} unoptimized/> : <Icon size={48} strokeWidth={1.4} aria-hidden="true"/>}
            {i===selected && <span><Check size={16} aria-label={t("Suggested","Vorschlag")}/></span>}
          </div>
          <h3>{name}</h3>
          {price && <b>{price}</b>}
          {specs.map(spec=><p key={spec}>{spec}</p>)}
        </article>)}
      </div>
    </div>
  </section>;
}
