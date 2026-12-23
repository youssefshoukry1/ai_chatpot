import { damagedOrderReply } from "../support-replies";

function entry(slug, en, de) {
  return { slug, en, de };
}

// Each language supplies a label, purpose, question, example reply and handoff boundary.
export const directory = {
  teams: [
    entry("customer-service",
      ["Customer service", "Help shoppers reach your team when an order needs a closer look", "I got two confirmation emails. Did I order twice?", "Compare the order numbers in both emails. If they’re different, reply to the latest email with both numbers so our team can check.", "Your team checks for duplicate orders and confirms whether one can still be cancelled."],
      ["Kundenservice", "Zeige Kunden, wie sie dein Team bei Fragen zu einer Bestellung erreichen", "Ich habe zwei Bestätigungen bekommen. Habe ich doppelt bestellt?", "Vergleiche die Bestellnummern in beiden E-Mails. Wenn sie unterschiedlich sind, antworte auf die neueste E-Mail und nenne beide Nummern.", "Dein Team prüft, ob zwei Bestellungen vorliegen und ob sich eine davon noch stornieren lässt."]),
    entry("marketing",
      ["Marketing & lead generation", "Guide interested visitors to the right team", "Can I order 100 custom gift boxes?", "For a bulk quote, include the quantity, design and preferred date in the business inquiry form.", "Sales confirms production capacity, pricing and delivery."],
      ["Marketing & Leadgenerierung", "Interessenten zum richtigen Team führen", "Kann ich 100 individuelle Geschenkboxen bestellen?", "Nenne im Geschäftskundenformular Stückzahl, Design und Wunschtermin.", "Der Vertrieb bestätigt Kapazität, Preis und Liefertermin."]),
  ],
  industries: [
    entry("finance-insurance",
      ["Finance & insurance", "Guide customers through account opening and policy questions", "How do I open a joint account?", "Choose Joint account in the application portal. Both applicants can review the document checklist there.", "Bank staff handle identity checks and account decisions in a secure channel."],
      ["Finanzen & Versicherungen", "Kunden bei Kontoeröffnung und Vertragsfragen begleiten", "Wie eröffne ich ein Gemeinschaftskonto?", "Wählt im Antragsportal das Gemeinschaftskonto aus. Dort findet ihr beide die Liste der erforderlichen Unterlagen.", "Die Bank prüft die Identität und entscheidet über die Eröffnung über einen sicheren Kanal."]),
    entry("media-publishing",
      ["Media & publishing", "Help subscribers access digital editions", "I get the paper. How do I read it online?", "Select Activate digital access on the subscription page and sign in with the email you used to subscribe.", "The subscriptions team checks access rights if the edition remains locked."],
      ["Medien & Verlage", "Abonnenten den digitalen Zugang erklären", "Ich bekomme die Zeitung. Wie lese ich sie online?", "Wähle Digitalzugang aktivieren und melde dich mit der E-Mail-Adresse deines Abos an.", "Der Leserservice prüft die Berechtigung, falls die Ausgabe gesperrt bleibt."]),
    entry("manufacturing",
      ["Industry, construction & manufacturing", "Help buyers locate technical documents", "Where can I find a drawing for this part?", "Search the parts catalog by model number and open Technical downloads for the drawing and revision date.", "An engineer confirms compatibility for custom installations."],
      ["Industrie, Bau & Fertigung", "Technische Unterlagen leichter finden", "Wo finde ich eine Zeichnung zu diesem Bauteil?", "Suche im Katalog nach der Modellnummer. Unter Technische Downloads findest du Zeichnung und Versionsdatum.", "Bei Sonderanfertigungen prüft das Technikteam die Kompatibilität."]),
    entry("tourism",
      ["Tourism, leisure & regions", "Help guests plan a visit around arrival times", "What if I arrive after reception closes?", "Use the late arrival option in your booking confirmation to request check-in instructions.", "Reception confirms after-hours access for the specific reservation."],
      ["Tourismus, Freizeit & Regionen", "Gäste bei der Anreise unterstützen", "Was passiert, wenn ich nach Rezeptionsschluss ankomme?", "Fordere über die Option Spätanreise in der Buchungsbestätigung Hinweise zum Check-in an.", "Die Rezeption bestätigt den Zugang für die jeweilige Buchung."]),
    entry("energy",
      ["Energy & infrastructure", "Explain routine meter readings and billing steps", "Where do I submit my meter reading?", "Open Meter readings in the customer portal, select the meter and enter the reading date and value.", "The utility reviews missing meters or disputed readings."],
      ["Energie & Infrastruktur", "Zählerstände und Abrechnung verständlich machen", "Wo melde ich meinen Zählerstand?", "Öffne im Kundenportal Zählerstände, wähle den Zähler und trage Datum und Stand ein.", "Der Versorger prüft fehlende Zähler oder strittige Werte."]),
    entry("education",
      ["Education, HR & services", "Guide applicants through enrollment", "Can I add a certificate after applying?", "Check the Documents section of your application for an upload option and the submission deadline.", "Admissions reviews late submissions and exceptions."],
      ["Bildung, Personal & Dienstleistungen", "Bewerber durch die Anmeldung führen", "Kann ich ein Zeugnis nachreichen?", "Unter Dokumente in deiner Bewerbung findest du die Upload-Option und die Abgabefrist.", "Die Zulassungsstelle prüft verspätete Unterlagen und Ausnahmen."]),
    entry("public-sector",
      ["Municipalities & public sector", "Help residents find the right local office", "Where can I report a broken streetlight?", "Open the municipal reporting form, choose Street lighting and mark the location on the map.", "The maintenance team checks the report and schedules repairs."],
      ["Kommunen & öffentlicher Dienst", "Bürger zur zuständigen Stelle führen", "Wo melde ich eine defekte Straßenlaterne?", "Wähle im Mängelmelder Straßenbeleuchtung und markiere den Standort auf der Karte.", "Der Bauhof prüft die Meldung und plant die Reparatur."]),
  ],
  "use-cases": [
    entry("damaged-items",
      ["Damaged items", "Show shoppers how to report damage so your team can review the order", "My order arrived damaged.", damagedOrderReply, "Your support team reviews the report, asks for photos if needed and checks whether a replacement or refund is possible."],
      ["Beschädigte Artikel", "Zeige Kunden, wie sie einen Schaden melden können, damit dein Team die Bestellung prüfen kann", "Meine Bestellung ist beschädigt angekommen.", "Es tut uns leid, dass deine Bestellung beschädigt angekommen ist. Bitte antworte auf deine Bestellbestätigung, damit unser Team dir helfen kann.", "Dein Supportteam prüft die Meldung, fragt bei Bedarf nach Fotos und klärt, ob Ersatz oder eine Erstattung möglich ist."]),
    entry("change-address",
      ["Change address", "Explain which address applies to a pending order", "Will updating my profile change my current delivery?", "Profile updates apply to future orders. For this delivery, open the order and request an address change.", "The shipping team checks whether the parcel can still be redirected."],
      ["Adresse ändern", "Profiladresse und Lieferadresse unterscheiden", "Ändert mein Profil auch die laufende Lieferung?", "Profiländerungen gelten für neue Bestellungen. Beantrage die Änderung für diese Lieferung direkt in der Bestellung.", "Der Versand prüft, ob eine Umleitung noch möglich ist."]),
    entry("contract-details",
      ["Check contract details", "Help customers find their renewal terms", "Where is my renewal date?", "Sign in and open Contracts. The renewal date appears under Term in your current agreement.", "A contract specialist resolves discrepancies and explains individual clauses."],
      ["Vertragsdetails prüfen", "Verlängerungsbedingungen finden", "Wo steht mein Verlängerungsdatum?", "Öffne nach der Anmeldung Verträge. Das Datum steht unter Laufzeit in deinem aktuellen Vertrag.", "Das Vertragsteam klärt Abweichungen und individuelle Klauseln."]),
    entry("verify-customers",
      ["Verify customers", "Direct customers to a secure verification process", "Can I send my ID here?", "Please keep documents out of chat. Open the verification page in your signed-in account instead.", "The authorized verification service checks identity. The chat does not approve documents."],
      ["Kunden verifizieren", "Zur sicheren Identitätsprüfung führen", "Kann ich meinen Ausweis hier senden?", "Bitte sende keine Dokumente im Chat. Öffne die Verifizierung in deinem angemeldeten Konto.", "Der zuständige Dienst prüft die Identität. Im Chat werden keine Dokumente freigegeben."]),
    entry("book-appointment",
      ["Book an appointment", "Help visitors select the right appointment type", "Can we discuss my project remotely?", "Select Video consultation in the booking calendar to see available times.", "The booking service confirms the appointment and sends the meeting link."],
      ["Termin buchen", "Passende Terminart auswählen", "Kann ich mein Projekt online besprechen?", "Wähle Videoberatung im Kalender, um freie Termine zu sehen.", "Der Buchungsdienst bestätigt den Termin und versendet den Link."]),
    entry("find-branch",
      ["Find a branch", "Help visitors locate nearby services", "Which location accepts returns on Saturday?", "Enter your postal code in the branch finder and filter by returns and Saturday opening hours.", "Branch staff confirm exceptions such as holiday hours and oversized items."],
      ["Filiale finden", "Standorte mit passenden Services finden", "Wo kann ich samstags etwas zurückgeben?", "Gib deine PLZ in der Filialsuche ein und filtere nach Rückgabe und Samstagsöffnung.", "Das Filialteam bestätigt Sonderöffnungszeiten und die Annahme von Sperrgut."]),
  ],
};
