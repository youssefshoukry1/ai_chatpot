import { readPage, content } from "./read.mjs";
import { select } from "./questions.mjs";

export const runtime = "nodejs";

function log(event, data) {
  if (process.env.NODE_ENV === "development")
    console.debug("[site-preview]", event, JSON.stringify(data, (key, value) =>
      key === "source" ? value.split("?")[0] : value));
}

function failure(status, reason) {
  log("failure", reason);
  return Response.json({ error: reason }, { status });
}

export async function POST(request) {
  if (request.headers.get("content-type") !== "application/json" ||
      !(Number(request.headers.get("content-length")) > 0 && Number(request.headers.get("content-length")) <= 4096))
    return failure(400, "invalid");
  let page;
  try {
    const url = new URL((await request.json()).address);
    url.hash = "";
    page = await readPage(url, AbortSignal.timeout(14000));
  } catch { return failure(400, "access"); }

  try {
    const data = await content(page);
    const { sections, faq, facts, lang } = data;
    log("extraction", { source: page.source, lang, sections: sections.length, faq: faq.length, facts: facts.length });
    if (!sections.length && !faq.length && !facts.length) return failure(424, "extraction");
    const items = select(data, page.source, log);
    if (!items.length) return failure(422, "insufficient");
    return Response.json({source:page.source, items});
  } catch { return failure(424, "extraction"); }
}