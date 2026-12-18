"use client";

import { pricingPlans } from "../../app/pricing-plans";
import { LocalizedText, useLandingLanguage } from "../../app/landing-language";
import Link from "next/link";
import { animate, LayoutGroup, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight, Building2, Check, Store, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const plans = [
  {
    id: "starter", Icon: Store,
    description: "For a shop owner setting up self-service answers.",
    features: ["Store policy replies", "Editable answer templates", "Test questions before launch"],
  },
  {
    id: "business", Icon: Users,
    description: "For a support team handling exceptions together.",
    features: ["Starter features", "Conversation history for the team", "Handoff with the shopper’s message"],
  },
  {
    id: "pro", Icon: Building2,
    description: "For teams managing support across several stores.",
    features: ["Business features", "Separate policies for each store", "Team onboarding assistance"],
  },
] as const;

const questions = [
  ["How do I get beta access?", "Join the waitlist with your email. Your plan choice records interest and does not guarantee a beta invitation."],
  ["Will I be charged?", "No. The toggle only compares proposed prices. Yearly savings compare the annual total with 12 monthly payments. Joining does not start a subscription."],
  ["Are there usage limits?", "Message volumes, team sizes and other usage limits have not been finalized."],
  ["Which integrations are included?", "Integrations are planned. Availability by plan is still undecided."],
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
  const { t, german } = useLandingLanguage();
  const percent = new Intl.NumberFormat(german ? "de-DE" : "en-US", { style: "percent", maximumFractionDigits: 2 });
  const [yearly, setYearly] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section className="pricing-preview" aria-labelledby="pricing-heading">
      <header className="pricing-preview-heading">
        <p className="site-page-label"><LocalizedText>{"Pricing preview"}</LocalizedText></p>
        <h1 id="pricing-heading"><LocalizedText>{"Find the right plan for"}</LocalizedText> <span><LocalizedText>{"your store"}</LocalizedText></span></h1>
        <p><LocalizedText>{"Prices and features are preliminary and may change. Joining the waitlist is free."}</LocalizedText></p>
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
        {plans.map(({ id, Icon, description, features }) => {
          const { name, monthly, yearly: annual } = pricingPlans[id];
          const period = yearly ? "yearly" : "monthly";
          const savings = percent.format(1 - annual / (12 * monthly));
          return (
            <article className="pricing-preview-card" data-featured={id === "business" || undefined} key={id}>
              <div className="pricing-preview-card-top">
                <Icon size={20} aria-hidden="true"/>
                {id === "business" && <span><LocalizedText>{"For growing stores"}</LocalizedText></span>}
              </div>
              <h2>{name}</h2>
              <p className="pricing-preview-plan-description"><LocalizedText>{description}</LocalizedText></p>
              <PlanPrice amount={yearly ? annual : monthly} maxDigits={String(Math.max(monthly, annual)).length} yearly={yearly} reduceMotion={reduceMotion}/>
              <p className="pricing-preview-savings">{german ? `Jährlich ${savings} sparen` : `Save ${savings} yearly`}</p>
              <Link href={`/?plan=${id}&billingPeriod=${period}#waitlist`} className="pricing-preview-action"
                aria-label={`${t("Join the waitlist")} — ${name}, ${t(yearly ? "Yearly" : "Monthly")}`}>
                {t("Join the waitlist")} <ArrowRight size={16} aria-hidden="true"/>
              </Link>
              <h3>{t("Proposed features")}</h3>
              <ul>
                {features.map(feature => <li key={feature}><Check size={16} aria-hidden="true"/>{t(feature)}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
      <Link href="/demo" className="pricing-preview-demo"><LocalizedText>{"Try the live demo"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
      <div className="pricing-faq">
        <h2>{t("Pricing FAQ")}</h2>
        {questions.map(([question, answer]) => (
          <details key={question} name="pricing-faq" onToggle={({ currentTarget }) => {
            if (currentTarget.open && !reduceMotion) {
              currentTarget.querySelector("p")?.animate(
                [{ opacity: 0 }, { opacity: 1 }],
                { duration: 250, easing: "ease-out" }
              );
            }
          }}>
            <summary>{t(question)}</summary>
            <p>{t(answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
