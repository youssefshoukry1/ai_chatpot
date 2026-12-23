"use client";

import { ArrowRight, Globe, Sparkle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import SitePreview from "./site-preview";
import { HeroWaves, DemoBenefits } from "./demo-visuals";
import { useLandingLanguage } from "./landing-language";

export default function Hero({ onPreview }: { onPreview: (url: URL) => void }) {
  const { german } = useLandingLanguage();
  const [invalid, setInvalid] = useState(false);
  const [site, setSite] = useState<{url: URL; id: number} | null>(null);
  const input = useRef<HTMLInputElement>(null);

  function closeChat() {
    setSite(null);
    input.current?.focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 959px)").matches) {
      input.current?.scrollIntoView({ block: "center" });
    }
  }

  function startDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = String(new FormData(event.currentTarget).get("store") || "").trim();
    let url: URL;
    try {
      url = new URL(/^https?:\/\//i.test(address) ? address : "https://" + address);
      if (url.username || url.password || url.port || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(url.hostname)) throw new Error();
      url.hash = "";
      url.protocol = "https:";
    } catch {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    setSite(previous => ({url, id: (previous?.id ?? 0) + 1}));
    onPreview(url);
  }

  return (
    <div className="shopreply-hero" lang={german ? "de" : "en"}>
      <section className="shopreply-open-hero ih-root" aria-labelledby="hero-title">
        <HeroWaves/>
        <div className="ih-shell hero-layout" data-chat={!!site}
          onKeyDown={event => { if (site && event.key === "Escape") closeChat(); }}>
          <div className="ih-hero-copy">
            <h1 className="ih-h1" id="hero-title">
              {german ? "Kundenservice" : "Customer support"}{" "}
              <span className="ih-h1-acc">{german ? "für deinen Onlineshop." : "for your online store."}</span>
            </h1>
            <p className="ih-lede">{german ? "Shopreply beantwortet häufige Fragen und verweist bei Sonderfällen auf dein Team." : "Shopreply answers routine questions and directs shoppers to your team for exceptions."}</p>
            <DemoBenefits/>
            <form className="store-entry" onSubmit={startDemo}>
              <span className="store-hint" id="store-hint">
                {german ? <>Shop-Link einfügen<br/>und Live-Q&amp;A testen</> : <>Paste your store link<br/>to try live Q&amp;A</>}
                <svg viewBox="0 0 48 38" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 2C8 20 21 31 44 31m-6-6 6 6-6 5"/>
                </svg>
              </span>
              <label>
                <Globe size={18} aria-hidden="true"/>
                <input ref={input} name="store" inputMode="url" autoCapitalize="none" spellCheck={false} required maxLength={1000}
                  placeholder={german ? "deinshop.de" : "yourstore.com"}
                  aria-label={german ? "Shop-Adresse" : "Store URL"}
                  aria-invalid={invalid} aria-describedby="store-hint store-note" onChange={() => setInvalid(false)}/>
              </label>
              <button type="submit"><Sparkle size={17} fill="currentColor" aria-hidden="true"/>{german ? "Live-Q&A testen" : "Try live Q&A"} <ArrowRight size={17} aria-hidden="true"/></button>
            </form>
            <p id="store-note" role="status">{invalid
              ? (german ? "Gib eine gültige Shop-Adresse ein, z. B. deinshop.de." : "Enter a valid store URL, such as yourstore.com.")
              : (german ? "Teste den Chat mit bis zu 3 Fragen und Antworten von deiner öffentlichen Seite." : "Preview a chat with up to 3 questions and answers from your public page.")}</p>
            <a className="hero-sample" href="#demo">
              {german ? "Beispielshop ausprobieren" : "Explore the sample store"} <ArrowRight size={15} aria-hidden="true"/>
            </a>
          </div>
          {site && <SitePreview key={site.id} url={site.url} onClose={closeChat}/>}
        </div>
      </section>
    </div>
  );
}
