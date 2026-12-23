import test from "node:test";
import assert from "node:assert/strict";
import { extract } from "../app/api/site-preview/content.mjs";
import { select } from "../app/api/site-preview/questions.mjs";
import { readPage } from "../app/api/site-preview/read.mjs";

const source = "https://example.org/menu";
const preview = html => select(extract(html), source);
const faq = (q,a) => "<details><summary>"+q+"</summary><p>"+a+"</p></details>";

test("prioritizes one linked FAQ over product fallback without inventing extras", () => {
  const items = preview('<h2>Pie</h2><p>5 €</p><h3>Ready to buy?</h3><p>Click here!</p>' +
    faq("Can I book a table?", "Call us after noon.") + faq("Can I book a table?", "Call us after noon."));
  assert.deepEqual(items,[{question:"Can I book a table?",answer:"Call us after noon.",source,lang:"en"}]);
});
test("keeps two existing FAQ pairs in source language, even if collapsed", () => {
  const rows = preview('<html lang="de-DE"><button aria-controls="a">Wie kann ich reservieren?</button><div id="a" hidden>Nur per Telefon.</div><dl><dt>Kann ich mit Karte bezahlen?</dt><dd>Ja, wir akzeptieren Visa.</dd></dl></html>');
  assert.equal(rows.length,2);
  assert.equal(rows[0].answer,"Nur per Telefon.");
  assert.equal(rows[1].lang,"de");
});
test("drops rhetorical copy and navigation, never uses the next question as the answer", () => {
  assert.equal(preview('<nav>'+faq("Can I order?", "Yes, call us.")+'</nav><h2>Why us?</h2><p>We are great!</p><h3>What does it cost?</h3><h3>More?</h3><p>Click here.</p>').length,0);
});
test("retains FAQPage answer instead of the first arbitrary paragraph", () => {
  const rows = preview('<script type="application/ld+json">{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"متى يتم الشحن؟","acceptedAnswer":{"@type":"Answer","text":"خلال يومين."}}]}</script>');
  assert.equal(rows[0].answer,"خلال يومين.");
  assert.equal(rows[0].lang,"ar");
});
test("preserves prices and chooses distinct product facts, capped at three", () => {
  const items = preview('<html lang="de"><body><div hidden id="S:1"><main><article aria-hidden="true"><h3>Gebäck</h3><p>5,50 €</p><p>Zutaten: Butter und Mehl</p></article><article><h3>Salat</h3><p>14 €</p><p>Zutaten: Gurken und Tomaten</p></article><p>Wir haben vegane Optionen.</p></main></div></body></html>');
  assert.equal(items.length,3);
  assert.equal(items[0].answer,"5,50 €");
  assert.match(items[1].question,/Salat/);
  assert.equal(items[1].answer,"Zutaten: Gurken und Tomaten");
  assert.ok(items.every(i=>i.lang==="de" && i.source===source));
});
test("does not convert an unpriced product into a price estimate", () => {
  assert.equal(preview('<h2>Travel adapter</h2><p>Contact us for pricing.</p>').length,0);
});
test("allows exact structured prices and specifications", () => {
  const rows=preview('<script type="application/ld+json">{"@type":"Product","name":"Bolt","offers":{"price":"25.00","priceCurrency":"EUR"},"additionalProperty":{"name":"Capacity","value":"5000 mAh"}}</script>');
  assert.deepEqual(rows.map(r=>r.answer),["25.00 EUR","Capacity: 5000 mAh"]);
});
test("rejects private, non-HTTPS and credentialed destinations", async () => {
  for (const url of ["https://127.0.0.1","http://example.org","https://a:b@example.org","https://example.org:8443"])
    await assert.rejects(readPage(new URL(url), AbortSignal.timeout(100)));
});