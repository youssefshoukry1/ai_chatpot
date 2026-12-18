"use client";

import { LocalizedText } from "./landing-language";
import Link from "next/link";
import { ArrowRight, Sparkle } from "lucide-react";
import StoreIllustration from "./store-illustration";

const stores = [
  {
    title: "Fashion & Apparel",
    label: "Fit & exchanges",
    question: "Can I swap a petite dress for a regular?",
    reply: "Yes, if the tags are still attached.",
    detail: "A size chart can explain fit, but it won’t tell a shopper whether they can exchange a sale item. Shopreply could explain the tag and sale conditions, then refer stock checks to your team.",
    href: "/solutions/returns",
    tone: "ink",
  },
  {
    title: "Home & Living",
    label: "Furniture delivery",
    question: "Will you carry the sofa upstairs?",
    reply: "Standard delivery stops at the curb.",
    detail: "For bulky furniture, the delivery point matters as much as the price. Shopreply could explain what curbside service includes and flag narrow stairs or special access requests for your team.",
    href: "/solutions/shipping",
    tone: "lavender",
  },
  {
    title: "Beauty & Skincare",
    label: "Split orders",
    question: "My refill arrived without the serum.",
    reply: "Check for a second dispatch email.",
    detail: "A refill and a preorder may ship separately. Shopreply could point shoppers to the dispatch email for each parcel and explain when to report a missing item to your team.",
    href: "/solutions/order-tracking",
    tone: "slate",
  },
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
            <p><LocalizedText>{item.detail}</LocalizedText></p>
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
    <section className="store-types" id="customer-examples" aria-labelledby="store-types-heading">
      <div className="store-types-wrap">
        <h2 id="store-types-heading"><LocalizedText>{"Built for the way"}</LocalizedText> <span><LocalizedText>{"you sell."}</LocalizedText></span></h2>
        <p><LocalizedText>{"These examples use fictional store policies. Select a card to explore the related solution."}</LocalizedText></p>
        <StoreGrid/>
      </div>
    </section>
  );
}
