"use client";

import { LocalizedText } from "../landing-language";
import Link from "next/link";
import { useInView } from "framer-motion";
import { ArrowRight, Clock3, MapPin, Package, ReceiptText, Truck } from "lucide-react";
import { useRef } from "react";

const deliveryWindow = "3–5 business days";
const question = "When will my order arrive?";
const policy = [
  { title: "Delivery time", detail: "Standard orders arrive 3–5 business days after dispatch.", Icon: Clock3 },
  { title: "Shipping fees", detail: "Standard shipping costs $5. Orders of $75 or more ship free.", Icon: ReceiptText },
  { title: "Delivery regions", detail: "Standard shipping is available in the contiguous US.", Icon: MapPin },
];

export default function ShippingExample() {
  const receiptRef = useRef(null);
  const inView = useInView(receiptRef, { once: true, amount: 0.3 });

  return (
    <section className="shipping-example" aria-label="Sample shipping policy and order" data-entered={inView}>
      <article className="shipping-policy">
        <h2><LocalizedText>{"What to include in your shipping policy"}</LocalizedText></h2>
        <p><LocalizedText>{"Here’s how a sample store sets expectations before checkout."}</LocalizedText></p>
        <dl>
          {policy.map(({ title, detail, Icon }) => (
            <div className="shipping-policy-row" key={title}>
              <span className="shipping-policy-icon"><Icon size={18} aria-hidden="true"/></span>
              <div><dt><LocalizedText>{title}</LocalizedText></dt><dd><LocalizedText>{detail}</LocalizedText></dd></div>
            </div>
          ))}
        </dl>
      </article>
      <article className="shipping-receipt" ref={receiptRef}>
        <header className="shipping-receipt-header">
          <span className="shipping-receipt-icon"><Package size={20} aria-hidden="true"/></span>
          <div><h2><LocalizedText>{"Order status"}</LocalizedText></h2><p><LocalizedText>{"Sample order #SR-2094"}</LocalizedText></p></div>
          <span className="shipping-receipt-status"><LocalizedText>{"Dispatched"}</LocalizedText></span>
        </header>
        <dl className="shipping-receipt-details">
          <div><dt><LocalizedText>{"Shipping method"}</LocalizedText></dt><dd><Truck size={16} aria-hidden="true"/> <LocalizedText>{"Standard shipping"}</LocalizedText></dd></div>
          <div className="shipping-estimate"><dt><LocalizedText>{"Estimated delivery"}</LocalizedText></dt><dd><LocalizedText>{deliveryWindow}</LocalizedText> <LocalizedText>{"after dispatch"}</LocalizedText></dd></div>
        </dl>
        <div className="shipping-receipt-conversation">
          <p className="shipping-receipt-question"><LocalizedText>{question}</LocalizedText></p>
          <div className="shipping-receipt-reply">
            <strong>Shopreply</strong>
            <p><LocalizedText>{"Your order has been dispatched. Standard delivery takes"}</LocalizedText> <LocalizedText>{deliveryWindow}</LocalizedText> <LocalizedText>{"from dispatch. Your shipping confirmation has the tracking link."}</LocalizedText></p>
          </div>
        </div>
        <div className="shipping-receipt-actions">
          <Link className="shipping-receipt-link" href={{ pathname: "/demo", query: { question }, hash: "demo" }}><LocalizedText>{"Try this question"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
          <Link className="shipping-receipt-link" href="/solutions/order-tracking"><LocalizedText>{"Track order"}</LocalizedText> <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
      </article>
    </section>
  );
}
