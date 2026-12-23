// Stable priority within the original page order. Labels are used for diversity only.
const needs = [
  ["price", /price|pricing|cost|preis|kostet|kosten|prix|cuánto|precio|السعر|تكلف|بكم/i],
  ["eligibility", /which (?:devices|products)|welche geräte|eligib|geeignet|compatible|kompatib|abdeckung|coverage|متوافق/i],
  ["returns", /return|refund|exchange|rückgabe|retoure|erstatt|umtausch|إرجاع|استرجاع/i],
  ["delivery", /shipping|deliver|versand|liefer|abhol|pickup|شحن|توصيل/i],
  ["booking", /reserv|book|appointment|termin|anfrag|frage ich .* an|حجز/i],
  ["details", /ingredient|zutaten|material|weight|gewicht|warranty|garantie|مكونات|ضمان/i],
  ["integration", /integration|connect|anbind|einbind|schnittstelle|ربط/i],
  ["timing", /how long|how fast|wie lange|wie schnell|opening|öffnungs|dauer|مدة/i],
  ["policy", /privacy|datenschutz|dsgvo|gdpr|payment|zahl|kündig|cancel|دفع/i],
];
const category = q => needs.find(([,re])=>re.test(q))?.[0];
const norm = value => value.toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu," ").trim();

function rejectFAQ({question:q, answer:a, explicit}) {
  if (q.length < 7 || a.length < 3 || a.length > 1100 || /[?؟？]$/.test(a) ||
      norm(q) === norm(a) || !/\p{L}/u.test(q)) return "missing or ambiguous answer";
  if (/^(?:ready\b|want to\b|looking for\b|interested\b|why (?:us|choose)|what (?:is this (site|website|page)|makes us)|who are we|(?:still |any )?questions|need help|did you know|warum (?:wir|uns)|bereit\b|lust auf|noch fragen|fragen zum|was macht uns|wer sind wir|kennen sie|kommt ihnen|هل أنت مستعد|لماذا نحن)/i.test(q) ||
      /^(?:click here|learn more|read more|sign up|jetzt starten|mehr erfahren|hier klicken|get started|zurück)\b/i.test(a)) return "marketing or navigation";
  if (!explicit && (!category(q) || !/^(?:how|what|when|where|which|can|is|do|does|are|will|wie|was|wann|wo|welche|ist|kann|gibt|muss|كم|كيف|متى|هل)\s/i.test(q))) return "unassociated heading";
  if (category(q) === "price" && !/[\d€$£]|free|depends|varies|quote|kosten|preis|abhäng|hängen|angebot|gratuit|مجاني|السعر/i.test(a)) return "no cost information";
  return null;
}

const labels = {
  en: {price:"How much does {name} cost?", ingredients:"What ingredients are in {name}?", spec:"What are the specifications for {name}?", delivery:"What are the delivery terms?", returns:"What are the return conditions?", booking:"How can I make a reservation?", warranty:"What warranty is offered?", service:"Which services are available?", food:"Do you have vegan options?"},
  de: {price:"Wie viel kostet „{name}“?", ingredients:"Welche Zutaten enthält „{name}“?", spec:"Welche technischen Daten hat „{name}“?", delivery:"Welche Lieferbedingungen gelten?", returns:"Welche Rückgabebedingungen gelten?", booking:"Wie kann ich reservieren?", warranty:"Welche Garantie gibt es?", service:"Welche Leistungen werden angeboten?", food:"Gibt es vegane Optionen?"},
  ar: {price:"كم سعر {name}؟", ingredients:"ما مكونات {name}؟", spec:"ما مواصفات {name}؟", delivery:"ما شروط التوصيل؟", returns:"ما شروط الإرجاع؟", booking:"كيف يمكنني الحجز؟", warranty:"ما مدة الضمان؟", service:"ما الخدمات المتاحة؟", food:"هل تتوفر خيارات نباتية؟"},
  fr: {price:"Quel est le prix de « {name} » ?", ingredients:"Quels sont les ingrédients de « {name} » ?", spec:"Quelles sont les caractéristiques de « {name} » ?", delivery:"Quelles sont les conditions de livraison ?", returns:"Quelles sont les conditions de retour ?", booking:"Comment réserver ?", warranty:"Quelle garantie est proposée ?"},
  es: {price:"¿Cuánto cuesta {name}?", ingredients:"¿Qué ingredientes lleva {name}?", spec:"¿Cuáles son las especificaciones de {name}?", delivery:"¿Cuáles son las condiciones de envío?", returns:"¿Cuáles son las condiciones de devolución?", booking:"¿Cómo puedo reservar?", warranty:"¿Qué garantía ofrecen?"},
};

const price = /^(?:(?:price|preis|prix|precio|السعر)\s*:?\s*)?((?:(?:from|ab|desde|à partir de)\s+)?(?:[$€£¥]\s*\d[\d.,]*|\d[\d.,]*\s*(?:[$€£¥]|USD|EUR|GBP|ريال|درهم))(?:\s*\/\s*(?:month|year|Monat|Jahr|kg|mois|mes))?)(?:\s*★.*)?$/i;
const policies = [
  ["returns", /returns?|refund|retoure|rückgabe|retour|devoluci|إرجاع/i, /\d+\s*(days?|tage|jours|días|يوم)|non.returnable|ausgeschlossen/i],
  ["delivery", /shipping|delivery|versand|liefer|livraison|envío|توصيل|شحن/i, /\d+\s*(business |working |werk)?(days?|tage|jours|días|يوم|أيام)|\d\s*[€£$]|free shipping|versandkostenfrei/i],
  ["booking", /reservation|reservier|réserv|reserva|الحجز/i, /online|phone|telefon|call|@|téléphone|teléfono|الهاتف/i],
  ["warranty", /warranty|garantie|garantía|ضمان/i, /\d+\s*(years?|months?|jahre|monate|ans|mois|años|meses|سنة|شهر)/i],
  ["food", /vegan/i, /vegan(?:e|en)? (?:options|optionen)/i],
  ["service", /our services|unsere leistungen|خدماتنا/i, /we (offer|provide)|wir bieten|نقدم/i],
];

function fallback({sections, facts, lang}) {
  const prompts = labels[lang];
  if (!prompts) return [];
  const options = [];
  function add(kind, name, value) {
    const label = prompts[kind];
    if (!label || !value || value.length > 480 || /[?؟]/.test(value)) return;
    if (label.includes("{name}") && (!name || name.length > 80 || /[?؟!]|^(menu|prices?|preise|pricing|products?|produkte|speisekarte|our services|shop|offers?|services)$/i.test(name))) return;
    options.push({question:label.replace("{name}", () => name), answer:value, topic:kind, name});
  }
  for (const f of facts) add(f.kind,f.name,f.value);
  for (const {heading,value} of sections) {
    const amount = value.match(price);
    if (amount) add("price",heading,amount[1]);
    else if (/^(zutaten|ingredients|ingrédients|ingredientes|المكونات)\s*:\s*\S/i.test(value)) add("ingredients",heading,value);
    else if (/^(material|weight|gewicht|dimensions|maße|capacity|kapazität|compatibility|kompatibilität|poids|peso|السعة|الوزن)\s*:\s*\S/i.test(value)) add("spec",heading,value);
    else {
      for (const [kind,topic,evidence] of policies) {
        if (topic.test(heading+" "+value) && evidence.test(value))
          add(kind,"",topic.test(value) ? value : heading + ": " + value);
      }
    }
  }
  return options;
}

export function select(page, source, log = () => {}) {
  const options = [];
  for (const faq of page.faq) {
    const reason = rejectFAQ(faq);
    if (reason) { log("rejected", {question:faq.question,reason}); continue; }
    const topic = category(faq.question);
    options.push({...faq,topic:topic || norm(faq.question),score:(faq.linked ? 20 : faq.explicit ? 10 : 0)+Number(!!topic)});
  }
  const candidates = options.length ? options.sort((a,b)=>b.score-a.score) : fallback(page);
  const selected = [];
  const topics = new Set(), names = new Set();
  for (const row of candidates) log("candidate",row.question);
  // Prefer three different decisions and products before repeating either.
  for (let pass=0;pass<3;pass++) {
    for (const row of candidates) {
      if (pass<2 && topics.has(row.topic) || pass===0 && row.name && names.has(row.name)) continue;
      if (selected.some(p=>norm(p.question)===norm(row.question) || norm(p.answer)===norm(row.answer))) continue;
      topics.add(row.topic);
      names.add(row.name);
      const item = {question:row.question,answer:row.answer,source,lang:page.lang};
      selected.push(item);
      log("selected",item);
      if (selected.length===3) return selected;
    }
  }
  return selected;
}
