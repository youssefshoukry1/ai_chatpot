"use client";

import Link from "next/link";
import { useInView } from "framer-motion";
import { ArrowRight, Clock3, MapPin, Package, ReceiptText, Truck } from "lucide-react";
import { useRef } from "react";

const deliveryWindow = "3–5 business days";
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
        <h2>What to include in your shipping policy</h2>
        <p>Here’s how a sample store sets expectations before checkout.</p>
        <dl>
          {policy.map(({ title, detail, Icon }) => (
            <div className="shipping-policy-row" key={title}>
              <span className="shipping-policy-icon"><Icon size={18} aria-hidden="true"/></span>
              <div><dt>{title}</dt><dd>{detail}</dd></div>
            </div>
          ))}
        </dl>
      </article>
      <article className="shipping-receipt" ref={receiptRef}>
        <header className="shipping-receipt-header">
          <span className="shipping-receipt-icon"><Package size={20} aria-hidden="true"/></span>
          <div><h2>Order status</h2><p>Sample order #SR-2094</p></div>
          <span className="shipping-receipt-status">Dispatched</span>
        </header>
        <dl className="shipping-receipt-details">
          <div><dt>Shipping method</dt><dd><Truck size={16} aria-hidden="true"/> Standard shipping</dd></div>
          <div className="shipping-estimate"><dt>Estimated delivery</dt><dd>{deliveryWindow} after dispatch</dd></div>
        </dl>
        <div className="shipping-receipt-conversation">
          <p className="shipping-receipt-question">When will my order arrive?</p>
          <div className="shipping-receipt-reply">
            <strong>Shopreply</strong>
            <p>Your order has been dispatched. Standard delivery takes {deliveryWindow} from dispatch. Your shipping confirmation has the tracking link.</p>
          </div>
        </div>
        <Link className="shipping-receipt-link" href="/solutions/order-tracking">Track order <ArrowRight size={16} aria-hidden="true"/></Link>
      </article>
    </section>
  );
}
