"use client";

import { LocalizedText, useLandingLanguage } from "../../app/landing-language";
import Link from "next/link";
import { animate, LayoutGroup, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight, Building2, Check, Store, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const plans = [
  { name: "Starter", description: "For shops starting with their most common customer questions.", monthly: 12, yearly: 99, Icon: Store, examples: ["Shipping questions", "Return and exchange policies", "Order tracking guidance"] },
  { name: "Business", description: "For growing stores with a team handling shopper requests.", monthly: 48, yearly: 399, Icon: Users, featured: true, examples: ["Store policy replies", "Testing common shopper scenarios", "Support handoff workflows"] },
  { name: "Enterprise", description: "For larger teams evaluating Shopreply across their stores.", monthly: 96, yearly: 899, Icon: Building2, examples: ["Multiple stores", "Platform integration needs", "Team onboarding needs"] },
];

const digitStrip = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

function RollingDigit({ digit, amount, place, hidden, reduceMotion }: { digit: number; amount: number; place: number; hidden: boolean; reduceMotion: boolean | null }) {
  const position = useMotionValue(digit);
  const offset = useTransform(position, value => `${-(value % 10) * 1.1}em`);
  const previousAmount = useRef(amount);

  useEffect(() => {
    const changed = previousAmount.current !== amount;
    previousAmount.current = amount;

    if (reduceMotion) {
      position.set(digit);
      return;
    }
    if (!changed) return;

    const current = position.get();
    const end = Math.ceil((current - digit) / 10) * 10 + digit + 20;
    const playback = animate(position, end, {
      duration: 1.12 + place * 0.1,
      ease: [0.2, 0.72, 0.3, 1],
    });
    return () => playback.stop();
  }, [amount, digit, place, position, reduceMotion]);

  return (
    <span className="pricing-preview-digit" hidden={hidden}>
      {reduceMotion ? digit : (
        <motion.span className="pricing-preview-digit-strip" style={{ y: offset }}>
          {digitStrip.map((number, index) => <span key={index}>{number}</span>)}
        </motion.span>
      )}
    </span>
  );
}

function PlanPrice({ amount, maxDigits, yearly, reduceMotion }: { amount: number; maxDigits: number; yearly: boolean; reduceMotion: boolean | null }) {
  const { german } = useLandingLanguage();
  const period = yearly ? "year" : "month";
  const digits = String(amount);
  const padded = digits.padStart(maxDigits, "0");

  return (
    <div className="pricing-preview-price">
      <span className="sr-only" aria-live="polite">${amount} {german ? "pro" : "per"} <LocalizedText>{period}</LocalizedText></span>
      <span className="pricing-preview-amount" aria-hidden="true">
        <span>$</span>
        <span className="pricing-preview-digits">
          {Array.from(padded, (digit, index) => (
            <RollingDigit key={index} digit={Number(digit)} amount={amount} place={maxDigits - index - 1} hidden={index < maxDigits - digits.length} reduceMotion={reduceMotion}/>
          ))}
        </span>
      </span>
      <span aria-hidden="true"> / <LocalizedText>{period}</LocalizedText></span>
    </div>
  );
}

export default function PricingSection() {
  const { t } = useLandingLanguage();
  const [yearly, setYearly] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section className="pricing-preview" aria-labelledby="pricing-heading">
      <header className="pricing-preview-heading">
        <p className="site-page-label"><LocalizedText>{"Pricing preview"}</LocalizedText></p>
        <h1 id="pricing-heading"><LocalizedText>{"Find the right plan for"}</LocalizedText> <span><LocalizedText>{"your store"}</LocalizedText></span></h1>
        <p><LocalizedText>{"These are sample plans and prices. Final pricing and features will be announced when early access opens."}</LocalizedText></p>
      </header>
      <LayoutGroup>
        <div className="pricing-preview-switch" role="group" aria-label={t("Billing period")}>
          {[{ label: "Monthly", yearly: false }, { label: "Yearly", yearly: true }].map(option => (
            <button type="button" key={option.label} aria-pressed={yearly === option.yearly} onClick={() => setYearly(option.yearly)}>
              {yearly === option.yearly && (
                <motion.span aria-hidden="true" layoutId={reduceMotion ? undefined : "pricing-period"} className="pricing-preview-thumb" transition={{ type: "spring", stiffness: 450, damping: 32 }}/>
              )}
              <span><LocalizedText>{option.label}</LocalizedText></span>
            </button>
          ))}
        </div>
      </LayoutGroup>
      <div className="pricing-preview-grid">
        {plans.map(({ name, description, monthly, yearly: annual, Icon, featured, examples }, index) => (
          <article className="pricing-preview-card" data-featured={featured || undefined} key={name} style={{ animationDelay: `${(index + 4) * 400}ms` }}>
            <div className="pricing-preview-card-top">
              <Icon size={20} aria-hidden="true"/>
              {featured && <span><LocalizedText>{"For growing stores"}</LocalizedText></span>}
            </div>
            <h2>{name}</h2>
            <p className="pricing-preview-plan-description"><LocalizedText>{description}</LocalizedText></p>
            <PlanPrice amount={yearly ? annual : monthly} maxDigits={String(Math.max(monthly, annual)).length} yearly={yearly} reduceMotion={reduceMotion}/>
            <Link href="/#waitlist" className="pricing-preview-action"><LocalizedText>{"Join the waitlist"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
            <h3>{t(name === "Enterprise" ? "Topics to discuss" : "Example use cases")}</h3>
            <ul>
              {examples.map(example => <li key={example}><Check size={16} aria-hidden="true"/><LocalizedText>{example}</LocalizedText></li>)}
            </ul>
          </article>
        ))}
      </div>
      <Link href="/demo" className="pricing-preview-demo"><LocalizedText>{"Try the live demo"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
    </section>
  );
}
