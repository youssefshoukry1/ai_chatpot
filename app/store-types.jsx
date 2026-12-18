"use client";

import { LocalizedText } from "./landing-language";
import Link from "next/link";
import { ArrowRight, Sparkle } from "lucide-react";
import StoreIllustration from "./store-illustration";

const stores = [
  { title: "Fashion & Apparel", label: "Sizing & Returns", question: "Can I exchange this for a different size?", reply: "Unused items can be exchanged within 30 days of delivery.", href: "/solutions/returns", tone: "ink" },
  { title: "Home & Living", label: "Shipping", question: "How much does shipping cost for this item?", reply: "Standard shipping is $5 and free on orders of $75 or more.", href: "/solutions/shipping", tone: "lavender" },
  { title: "Beauty & Skincare", label: "Order tracking", question: "My order shipped. Where can I track it?", reply: "Open the tracking link in your shipping confirmation.", href: "/solutions/order-tracking", tone: "slate" },
];

function StoreGrid() {
  return (
    <ul className="store-types-grid">
      {stores.map(item => {
        const { title, label, href, tone } = item;
        return (
          <li key={title}>
            <Link className="store-type-link" data-tone={tone} href={href}>
              <span className="store-type-art">
                <span className="store-type-badge"><Sparkle size={12} fill="currentColor" aria-hidden="true"/><LocalizedText>{label}</LocalizedText></span>
                <StoreIllustration tone={tone}/>
                <Exchange item={item}/>
              </span>
              <span className="store-type-caption">
                <strong><LocalizedText>{title}</LocalizedText></strong>
                <span className="store-type-arrow" aria-hidden="true"><ArrowRight size={15}/></span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function Exchange({ item }) {
  return (
    <span className="store-type-exchange">
      <span className="store-type-question">“<LocalizedText>{item.question}</LocalizedText>”</span>
      <span className="store-type-reply"><LocalizedText>{item.reply}</LocalizedText></span>
    </span>
  );
}

export default function StoreTypes() {
  return (
    <section className="store-types" aria-labelledby="store-types-heading">
      <div className="store-types-wrap">
        <h2 id="store-types-heading"><LocalizedText>{"Built for the way"}</LocalizedText> <span><LocalizedText>{"you sell."}</LocalizedText></span></h2>
        <p><LocalizedText>{"Explore the questions shoppers ask in stores like yours."}</LocalizedText></p>
        <StoreGrid/>
      </div>
    </section>
  );
}
