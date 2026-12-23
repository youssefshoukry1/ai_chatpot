export function workspaceFor(slug, t) {
  switch (slug) {
    case "fashion": return {
      steps: [
        t("My jacket measures 52 cm across. Which size matches?", "Meine Jacke ist 52 cm breit. Welche Größe passt dazu?"),
        t("The cropped jacket chart lists size M at 52 cm across the chest.", "Die Tabelle der Kurzjacke nennt für M eine Brustweite von 52 cm."),
        t("M matches that width. Compare the 60 cm sleeve length with your jacket too.", "M entspricht dieser Breite. Vergleiche auch die Ärmellänge von 60 cm mit deiner Jacke."),
      ],
      related: ["shipping", "returns", "damaged-items"],
    };
    case "beauty": return {
      title: t("Keep formulas separate", "Rezepturen getrennt pflegen"),
      copy: t("Link each bottle size to its own label so shoppers can tell which ingredients belong to the version in their cart.", "Ordne jeder Größe ihr eigenes Etikett zu. So sehen Kunden, welche Inhaltsstoffe zur gewählten Variante gehören."),
      record: t("Serum variants", "Serumvarianten"),
      rows: [
        [t("Travel size","Reisegröße"), t("Original formula","Originalrezeptur")],
        [t("Full size","Originalgröße"), t("Reformulated","Neue Rezeptur")],
        [t("Gift set","Geschenkset"), t("Version unconfirmed","Version ungeklärt")],
      ],
      steps: [
        t("Does the gift set contain the new serum?", "Enthält das Geschenkset das neue Serum?"),
        t("The set lists a serum but doesn’t specify the formula.", "Das Set enthält ein Serum ohne Angabe zur Rezeptur."),
        t("The listing doesn’t say. Ask the store to check the label on the set before you order.", "Das steht nicht im Angebot. Bitte den Shop vor dem Kauf, das Etikett des Sets zu prüfen."),
      ],
      related: ["returns","damaged-items","customer-service"],
    };
    case "electronics": return {
      title: t("Match the feature to the connection", "Funktionen nach Anschluss unterscheiden"),
      copy: t("A headset can play sound and still leave the microphone silent. Keep the supported features next to each cable type.", "Auch wenn der Ton funktioniert, kann das Mikrofon stumm bleiben. Halte die Funktionen pro Kabeltyp fest."),
      record: t("Headset · Console mode","Headset · Konsolenmodus"),
      rows: [
        ["USB",t("Game audio","Spielton")],
        [t("Controller cable","Controller-Kabel"), t("Game audio and voice chat","Spielton und Sprachchat")],
        [t("Wireless","Kabellos"),t("Not listed","Keine Angabe")],
      ],
      steps: [
        t("I hear the game but my friends can’t hear me. Why?", "Ich höre das Spiel, aber meine Freunde hören mich nicht. Warum?"),
        t("The console guide lists microphone support over the controller cable.", "Laut Konsolenanleitung funktioniert das Mikrofon über das Controller-Kabel."),
        t("If you’re using USB, switch to the included controller cable for voice chat.", "Falls du USB nutzt, wechsle für den Sprachchat zum beiliegenden Controller-Kabel."),
      ],
      related: ["customer-service","returns","damaged-items"],
    };
    case "home": return {
      title: t("Show where delivery ends", "Den Lieferort klar benennen"),
      copy: t("Keep the drop-off point and optional services together so a shopper can choose the right delivery option for a bulky item.", "Halte Lieferort und Zusatzleistungen zusammen fest, damit Kunden bei sperrigen Möbeln die richtige Option wählen."),
      record: t("Sofa delivery options","Sofalieferung"),
      rows: [
        ["Standard",t("Curbside","Bordsteinkante")],
        [t("Room delivery","Zimmerlieferung"),t("Floor required","Etage angeben")],
        [t("Assembly","Montage"),t("Separate booking","Separat buchbar")],
      ],
      steps: [
        t("I live on the third floor. Which option should I choose?", "Ich wohne im dritten Stock. Welche Option brauche ich?"),
        t("Standard delivery stops at the curb. Room delivery requires a floor number.", "Standardlieferung bis zur Bordsteinkante. Zimmerlieferung erfordert die Etage."),
        t("Choose room delivery and enter the third floor. For a narrow stairwell, check access with the store first.", "Wähle Zimmerlieferung und gib den dritten Stock an. Kläre enge Treppen vorher mit dem Shop."),
      ],
      related: ["shipping","damaged-items","customer-service"],
    };
    case "shipping": return {
      title: t("Make the cutoff clear","Die Versandgrenze festlegen"),
      copy: t("Set the exact threshold and the shipping method it applies to. A small difference at checkout can change the answer.", "Lege den genauen Grenzwert und die Versandart fest. Schon ein kleiner Unterschied im Warenkorb kann die Antwort ändern."),
      record: t("Standard shipping","Standardversand"),
      rows: [
        [t("Delivery estimate","Lieferzeit"),t("3–5 business days","3–5 Werktage")],
        [t("Free shipping","Gratisversand"),t("Over $75","Über 75 $")],
        [t("Guaranteed arrival","Termingarantie"),t("None","Keine")],
      ],
      steps: [
        t("My order is $82. Is standard shipping free?", "Meine Bestellung kostet 82 $. Ist der Standardversand kostenlos?"),
        t("The order exceeds the sample store’s $75 threshold.", "Der Bestellwert liegt über der Grenze von 75 $."),
        t("Yes, your $82 order qualifies for free standard shipping.", "Ja, bei 82 $ ist der Standardversand kostenlos."),
      ],
      related: ["home","returns","damaged-items"],
    };
    case "returns": return {
      title: t("Define the return window","Die Rückgabefrist festlegen"),
      copy: t("Record when the clock starts, which items qualify and how shoppers should make their request.", "Halte fest, wann die Frist beginnt, welche Artikel infrage kommen und wie Kunden die Rückgabe anfragen."),
      record: t("Standard returns","Reguläre Retouren"),
      rows: [
        [t("Deadline","Frist"),t("30 days from delivery","30 Tage ab Lieferung")],
        [t("Condition","Zustand"),t("Unused","Unbenutzt")],
        [t("First contact","Erstkontakt"),t("Order confirmation","Bestellbestätigung")],
      ],
      steps: [
        t("I received this unused bag 32 days ago. Can I return it?", "Die unbenutzte Tasche kam vor 32 Tagen. Kann ich sie zurückgeben?"),
        t("The item is unused, but the 30-day window has passed.", "Die Tasche ist unbenutzt, aber die 30 Tage sind vorbei."),
        t("The deadline has passed. Reply to your confirmation email to ask the store about an exception.", "Die Frist ist abgelaufen. Antworte auf die Bestellbestätigung und frage nach einer Ausnahme."),
      ],
      related: ["fashion","beauty","damaged-items"],
    };
    case "damaged-items": return {
      title: t("Give shoppers a clear reporting path","Schäden gezielt melden"),
      copy: t("Specify where a report should go and which details the store needs before deciding on a replacement.", "Lege fest, wohin die Meldung geht und welche Angaben der Shop für eine Entscheidung über Ersatz braucht."),
      record: t("Damage reports","Schadensmeldungen"),
      rows: [
        [t("Contact","Kontakt"),t("Reply to order email","Auf Bestellmail antworten")],
        [t("Include","Angaben"),t("Item and damage","Artikel und Schaden")],
        [t("Replacement","Ersatz"),t("Store review required","Shop prüft den Fall")],
      ],
      steps: [
        t("My lamp arrived cracked. Should I send it back now?", "Meine Lampe hat einen Riss. Soll ich sie gleich zurückschicken?"),
        t("The store asks for a damage report before giving return instructions.", "Der Shop braucht zuerst eine Schadensmeldung."),
        t("Reply to your order email describing the crack. Wait for the store’s instructions before shipping the lamp.", "Beschreibe den Riss in einer Antwort auf die Bestellmail. Warte vor dem Versand auf die Rückmeldung des Shops."),
      ],
      related: ["returns","home","customer-service"],
    };
    case "customer-service": return {
      title: t("Know when to involve the store","Wann der Shop übernehmen sollte"),
      copy: t("Separate questions a policy can answer from issues that require access to a customer’s order.", "Unterscheide Fragen zu Shop-Regeln von Anliegen, die Zugriff auf eine Bestellung erfordern."),
      record: t("Contact guide","Kontaktleitfaden"),
      rows: [
        [t("General question","Allgemeine Frage"),t("Store policies","Shop-Regeln")],
        [t("Order changes","Bestelländerungen"),t("Contact the store","Shop kontaktieren")],
        [t("No confirmation","Keine Bestätigung"),t("Contact form","Kontaktformular")],
      ],
      steps: [
        t("I used the wrong email at checkout. Can you fix it?", "Meine E-Mail-Adresse war falsch. Kannst du sie ändern?"),
        t("Only the store can update an order. The confirmation email may be inaccessible.", "Nur der Shop kann die Bestellung ändern. Die Bestellmail ist eventuell nicht erreichbar."),
        t("Use the store’s contact form to request a correction. Don’t share payment details in this chat.", "Bitte den Shop über das Kontaktformular um Korrektur. Teile hier keine Zahlungsdaten."),
      ],
      related: ["shipping","returns","electronics"],
    };
  }
}
