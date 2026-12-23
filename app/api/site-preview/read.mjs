import { lookup } from "node:dns/promises";
import { get } from "node:https";
import ipaddr from "ipaddr.js";
import { extract } from "./content.mjs";

export async function readPage(url, signal, hops = 0, asset = false) {
  if (hops > 4 || url.protocol !== "https:" || url.port || url.username || url.password ||
      !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname)) throw Error("Invalid URL");
  const { address } = await lookup(url.hostname, { family: 4 });
  if (ipaddr.parse(address).range() !== "unicast") throw Error("Not a public endpoint");
  const result = await new Promise((resolve, reject) => {
    get(url, {
      agent: false, family: 4, signal,
      lookup: (_, options, done) => done(null, address, 4),
      headers: { Accept: asset ? "*/*" : "text/html", "User-Agent": "Shopreply-Preview/1.0" },
    }, res => {
      res.on("error", reject);
      const type = res.headers["content-type"] || "";
      if ([301,302,303,307,308].includes(res.statusCode) && res.headers.location && !asset) {
        resolve({ redirect: res.headers.location });
        res.destroy();
        return;
      }
      if (res.statusCode !== 200 || (!asset && !/^text\/html\b/i.test(type))) {
        reject(Error("Page unavailable"));
        res.destroy();
        return;
      }
      const chunks = [];
      let size = 0;
      res.on("data", chunk => {
        size += chunk.length;
        if (size > 2500000) res.destroy(Error("Response too large"));
        else chunks.push(chunk);
      });
      res.on("end", () => resolve({ html: Buffer.concat(chunks).toString(), type, source: url.href }));
    }).on("error", reject);
  });
  if (result.redirect) return readPage(new URL(result.redirect, url), signal, hops + 1);
  return result;
}

// The browser has no direct network. Only replay the public HTML and a limited
// set of checked GETs from that same origin, with no browser credentials.
async function rendered(page) {
  const { chromium } = await import("playwright-core");
  const browser = await chromium.launch({
    channel: "chrome", chromiumSandbox: true, timeout: 8000,
    proxy: { server: "http://127.0.0.1:1", bypass: "<-loopback>" },
    args: ["--disable-background-networking","--disable-quic","--force-webrtc-ip-handling-policy=disable_non_proxied_udp"],
  });
  try {
    const context = await browser.newContext({ serviceWorkers: "block", acceptDownloads: false });
    await context.routeWebSocket("**/*", socket => socket.close());
    const tab = await context.newPage();
    const origin = new URL(page.source).origin;
    let remaining = 24;
    const signal = AbortSignal.timeout(9000);
    await context.route("**/*", async route => {
      try {
        const req = route.request();
        const url = new URL(req.url());
        if (url.origin !== origin || req.method() !== "GET" || --remaining < 0) return await route.abort();
        if (req.isNavigationRequest() && url.href === page.source && req.frame() === tab.mainFrame())
          return await route.fulfill({ contentType: "text/html", body: page.html });
        if (!["script","fetch","xhr"].includes(req.resourceType())) return await route.abort();
        const resource = await readPage(url, signal, 0, true);
        await route.fulfill({ contentType: resource.type, body: resource.html });
      } catch { await route.abort().catch(() => {}); }
    });
    await tab.goto(page.source, { waitUntil: "domcontentloaded", timeout: 9500 });
    await tab.waitForLoadState("networkidle", { timeout: 2500 }).catch(() => {});
    return extract(await tab.content());
  } finally { await browser.close(); }
}

export async function content(page) {
  const raw = extract(page.html);
  const size = data => data.sections.reduce((n,s) => n+s.value.length,0);
  const length = size(raw);
  if (raw.faq.length || raw.facts.length || length > 450 || !/<script\b/i.test(page.html)) return raw;
  try {
    const dynamic = await rendered(page);
    if (dynamic.faq.length || dynamic.facts.length || size(dynamic) > length) return dynamic;
  } catch (error) {
    if (process.env.NODE_ENV !== "production") console.warn("[site-preview] render", error.message.slice(0,120));
    if (length < 60) throw error;
  }
  return raw;
}
