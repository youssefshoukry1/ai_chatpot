import { parse } from "node-html-parser";

const clean = value => String(value ?? "").replace(/\s+/g, " ").trim();
const text = node => clean(node?.structuredText);
const plain = value => typeof value === "string" ? text(parse(value)) : "";
const list = v => v == null ? [] : [v].flat();
const clutter = /cookie[-_ ]?(banner|consent|notice|bar)|onetrust|cookiebot|newsletter|breadcrumb|social-links|footer-menu|footer-nav|w-form-(done|fail)/i;
const faqClass = /faq|accordion|frequent|questions?-answers?|häufige fragen/i;

function metadata(item, result, depth = 0) {
  if (!item || typeof item !== "object" || depth > 10) return;
  if (Array.isArray(item)) {
    for (const child of item) metadata(child, result, depth + 1);
    return;
  }
  const types = list(item["@type"]);
  if (types.includes("Question")) {
    const answer = list(item.acceptedAnswer)[0];
    if (item.name && answer?.text) result.faq.push({ question: plain(item.name), answer: plain(answer.text), explicit: true, linked: true });
  }
  if (types.some(t => ["Product","Service","Recipe","MenuItem"].includes(t)) && item.name) {
    const name = plain(item.name);
    const offers = list(item.offers);
    const offer = offers.length === 1 && offers[0];
    if (offer && /^\d+(?:[.,]\d+)?$/.test(offer.price) && /^[A-Z]{3}$/.test(offer.priceCurrency))
      result.facts.push({ name, kind: "price", value: offer.price + " " + offer.priceCurrency });
    if (item.recipeIngredient) result.facts.push({ name, kind: "ingredients", value: list(item.recipeIngredient).map(plain).join(", ") });
    for (const p of list(item.additionalProperty)) {
      if (p?.name && p.value != null) result.facts.push({ name, kind: "spec", value: clean(p.name + ": " + p.value + " " + (p.unitText || "")) });
    }
  }
  for (const v of Object.values(item)) if (typeof v === "object") metadata(v, result, depth + 1);
}

function collectFAQ(root, faq) {
  const ids = new Map(root.querySelectorAll("[id]").map(el => [el.id, el]));
  for (const node of root.querySelectorAll('summary,dt,h2,h3,h4,h5,button,[aria-controls],[itemprop=name],.faq-question,.faq_question,p,strong')) {
    const question = text(node).replace(/\s*[+−–]\s*$/, "");
    if (!/[?？؟]$/.test(question) || question.length > 180) continue;
    const parent = node.parentNode;
    const controlled = ids.get(node.getAttribute("aria-controls"));
    let answer = "", explicit = true;
    if (controlled) answer = text(controlled);
    else if (node.tagName === "SUMMARY" && parent?.tagName === "DETAILS")
      answer = parent.childNodes.filter(n => n !== node).map(n => clean(n.structuredText ?? n.text)).join(" ").trim();
    else if (node.tagName === "DT" && node.nextElementSibling?.tagName === "DD") answer = text(node.nextElementSibling);
    else if (node.getAttribute("itemprop") === "name") answer = text(parent?.querySelector('[itemprop="acceptedAnswer"]'));
    else {
      let current = node;
      explicit = false;
      for (let i = 0; i < 5 && current; i++, current = current.parentNode) {
        if (faqClass.test(current.id + " " + current.getAttribute("class"))) explicit = true;
      }
      const next = node.nextElementSibling || (text(parent) === question && parent.nextElementSibling);
      if (next && /^(P|DIV|UL|OL|DD|SPAN)$/.test(next.tagName) &&
          !next.querySelector("button,summary,h2,h3,h4,form") && (explicit || next.tagName === "P")) answer = text(next);
    }
    if (answer) faq.push({ question, answer, explicit, linked: !!controlled || node.tagName === "SUMMARY" });
  }
}

export function extract(html) {
  const root = parse(html);
  const lang = root.querySelector("html")?.getAttribute("lang")?.split(/[-_]/)[0].toLowerCase();
  const result = { lang, sections: [], faq: [], facts: [] };
  for (const script of root.querySelectorAll('script[type="application/ld+json"]')) {
    try { metadata(JSON.parse(script.rawText), result); } catch { /* Ignore malformed JSON-LD. */ }
  }
  root.querySelectorAll("head,script,style,svg,noscript,nav,form,iframe,canvas,template,[role=navigation]").forEach(n => n.remove());
  for (const node of root.querySelectorAll("[class],[id]")) {
    if (clutter.test(node.id + " " + node.getAttribute("class"))) node.remove();
  }
  // Read associated closed accordion panels before removing other hidden elements.
  collectFAQ(root, result.faq);
  root.querySelectorAll("[hidden],[aria-hidden=true]").forEach(n => {
    if (/^S:[a-z0-9]+$/i.test(n.id) && n.querySelector("main,section,article")) return;
    if (n.hasAttribute("aria-hidden") && n.querySelector("h2,h3,h4,dt") && n.querySelector("p,dd")) return;
    n.remove();
  });
  const seen = new Set();
  let heading = "", line = "";
  function flush() {
    const value = clean(line);
    line = "";
    const key = heading + "|" + value;
    if (seen.has(key) || value.length < 2 || value.length > 1200 || result.sections.length >= 2500) return;
    seen.add(key);
    result.sections.push({ heading, value });
  }
  function visit(node, depth = 0) {
    if (depth > 80) return;
    if (node.nodeType === 3) { line += node.text; return; }
    const tag = node.tagName;
    if (/^(BUTTON|FOOTER|SUMMARY|SELECT)$/.test(tag)) return;
    if (tag === "A" && /^(learn more|read more|buy now|contact us|mehr erfahren|jetzt |start |book |get |try |tisch reservieren|demo |komplette |zur )/i.test(text(node))) return;
    if (/^H[1-6]$/.test(tag) || node.getAttribute("itemprop") === "name") {
      flush();
      heading = text(node);
      return;
    }
    if (tag === "TR") {
      flush();
      line = node.querySelectorAll("th,td").map(text).join(": ");
      flush();
      return;
    }
    const block = /^(ARTICLE|SECTION|DIV|P|LI|DT|DD|ADDRESS|BR|DETAILS|MAIN|FIGURE)$/.test(tag);
    if (block) flush();
    const previous = heading;
    if (tag === "SPAN") line += " ";
    for (const child of node.childNodes) visit(child, depth + 1);
    if (block) flush();
    if (tag === "SPAN") line += " ";
    if (/^(ARTICLE|SECTION|DETAILS|LI|FIGURE)$/.test(tag) || (tag === "DIV" && previous !== heading && node.querySelector("p,li,table"))) heading = previous;
  }
  visit(root.querySelector("body") || root);
  flush();
  if (!lang) {
    const sample = [...result.faq.map(q=>q.question), ...result.sections.map(s=>s.value)].join(" ");
    result.lang = /[ء-ي]/.test(sample) ? "ar" : /\b(der|die|das|und|mit|für|zutaten|versand|wie|welche)\b/i.test(sample) ? "de" : "en";
  }
  return result;
}
