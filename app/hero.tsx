"use client";

import { ArrowRight, CircleCheck, Globe } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useLandingLanguage } from "./landing-language";

export default function Hero({ onPreview }: { onPreview: (host: string) => void }) {
  const { german } = useLandingLanguage();
  const [invalid, setInvalid] = useState(false);

  function startDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = String(new FormData(event.currentTarget).get("store") || "").trim();
    let host: string;
    try {
      const url = new URL(/^https?:\/\//i.test(address) ? address : "https://" + address);
      if (url.username || url.password || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(url.hostname)) throw new Error();
      host = url.hostname;
    } catch {
      setInvalid(true);
      return;
    }
    setInvalid(false);
    onPreview(host);
    const demo = document.getElementById("demo");
    demo?.focus({ preventScroll: true });
    demo?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="shopreply-hero" lang={german ? "de" : "en"}>
      <section className="shopreply-open-hero ih-root" aria-labelledby="hero-title">
        <svg className="hero-waves" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <path key={i} vectorEffect="non-scaling-stroke"
              d={`M-40 ${155 + i * 15} C190 ${150 + i * 4} 220 ${590 + i * 7} 690 450
                  M750 210 C1150 ${280 - i * 13} 1210 ${530 - i * 5} 1480 ${405 - i * 14}`}/>
          ))}
        </svg>
        <div className="ih-shell hero-layout">
          <div className="ih-hero-copy">
            <h1 className="ih-h1" id="hero-title">
              {german ? "Kundenservice" : "Customer support"}{" "}
              <span className="ih-h1-acc">{german ? "für deinen Onlineshop." : "for your online store."}</span>
            </h1>
            <p className="ih-lede">{german ? "Shopreply beantwortet häufige Fragen und verweist bei Sonderfällen auf dein Team." : "Shopreply answers routine questions and directs shoppers to your team for exceptions."}</p>
            <ul className="hero-demo-benefits">
              <li><CircleCheck aria-hidden="true"/>{german ? "Demo ohne Anmeldung" : "No sign-up required"}</li>
              <li><CircleCheck aria-hidden="true"/>{german ? "Beispielantworten anpassen" : "Customize sample answers"}</li>
            </ul>
            <form className="store-entry" onSubmit={startDemo}>
              <label>
                <Globe size={18} aria-hidden="true"/>
                <input name="store" inputMode="url" autoCapitalize="none" spellCheck={false} required
                  placeholder={german ? "deinshop.de" : "yourstore.com"}
                  aria-label={german ? "Shop-Adresse" : "Store URL"}
                  aria-invalid={invalid} aria-describedby="store-note" onChange={() => setInvalid(false)}/>
              </label>
              <button type="submit">{german ? "Demo starten" : "Try the demo"} <ArrowRight size={17} aria-hidden="true"/></button>
            </form>
            <p id="store-note" role="status">{invalid
              ? (german ? "Gib eine gültige Shop-Adresse ein, z. B. deinshop.de." : "Enter a valid store URL, such as yourstore.com.")
              : (german ? "Die Domain dient nur als Name für die Demo. Dein Shop wird nicht ausgelesen." : "Your domain labels the demo. We don’t scan or connect to your store.")}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
