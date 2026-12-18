"use client";

import { useLandingLanguage } from "../landing-language";
import Link from "next/link";
import { useInView } from "framer-motion";
import { ArrowRight, Clock3, Headphones, Mail, Package, ReceiptText, RotateCcw, Truck } from "lucide-react";
import { useRef } from "react";

const icons = {
  shipping: [Clock3, ReceiptText, Truck],
  returns: [Clock3, Package, RotateCcw],
  "order-tracking": [Mail, ReceiptText, Mail],
};

export default function SolutionExample({ topic, solution }) {
  const { t } = useLandingLanguage();
  const [First, Second, Method] = icons[topic];
  const rows = [First, Second, Headphones];
  const receiptRef = useRef(null);
  const inView = useInView(receiptRef, { once: true, amount: 0.3 });

  return (
    <section className="shipping-example" aria-label={t(solution.label)} data-entered={inView}>
      <article className="shipping-policy">
        <h2>{t(solution.heading)}</h2>
        <p>{t("See how Shopreply applies the sample store’s rules.")}</p>
        <dl>
          {solution.policy.map(([title, detail], index) => {
            const Icon = rows[index];
            return (
              <div className="shipping-policy-row" key={title}>
                <span className="shipping-policy-icon"><Icon size={18} aria-hidden="true"/></span>
                <div>
                  <dt>{t(title)}</dt>
                  <dd>{t(detail)}</dd>
                </div>
              </div>
            );
          })}
        </dl>
      </article>
      <article className="shipping-receipt" ref={receiptRef}>
        <header className="shipping-receipt-header">
          <span className="shipping-receipt-icon"><Package size={20} aria-hidden="true"/></span>
          <div><h2>{t("Sample conversation")}</h2><p>{t(solution.label)}</p></div>
          <span className="shipping-receipt-status">{t("Sample policy")}</span>
        </header>
        <dl className="shipping-receipt-details">
          {solution.facts.map(([label, value], index) => (
            <div key={label} className={index === 1 ? "shipping-estimate" : undefined}>
              <dt>{t(label)}</dt>
              <dd>{index === 0 && <Method size={16} aria-hidden="true"/>}{t(value)}</dd>
            </div>
          ))}
        </dl>
        <div className="shipping-receipt-conversation">
          <p className="shipping-receipt-question">{t(solution.question)}</p>
          <div className="shipping-receipt-reply">
            <strong>Shopreply</strong>
            <p>{t(solution.reply)}</p>
          </div>
        </div>
        <div className="shipping-receipt-conversation">
          <div><strong>{t("Demo and planned features")}</strong><p>{t(solution.planned)}</p></div>
        </div>
        <div className="shipping-receipt-actions">
          <Link className="shipping-receipt-link" href="/demo#demo-answers">{t("Edit sample answers")} <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </article>
    </section>
  );
}
