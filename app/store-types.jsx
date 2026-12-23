"use client";

import { LocalizedText } from "./landing-language";
import Link from "next/link";
import { ArrowUpRight, Shirt, Armchair, Droplet } from "lucide-react";
import styles from "./industries.module.css";

const stores = [
  {
    title: "Fashion & Apparel",
    label: "Fit & exchanges",
    question: "Can I swap a petite dress for a regular?",
    reply: "Yes, if the tags are still attached.",
    detail: "A size chart can explain fit, but it won’t tell a shopper whether they can exchange a sale item. Shopreply could explain the tag and sale conditions, then refer stock checks to your team.",
    href: "/solutions/returns",
    Icon: Shirt,
  },
  {
    title: "Home & Living",
    label: "Furniture delivery",
    question: "Will you carry the sofa upstairs?",
    reply: "Standard delivery stops at the curb.",
    detail: "For bulky furniture, the delivery point matters as much as the price. Shopreply could explain what curbside service includes and flag narrow stairs or special access requests for your team.",
    href: "/solutions/shipping",
    Icon: Armchair,
  },
  {
    title: "Beauty & Skincare",
    label: "Split orders",
    question: "My refill arrived without the serum.",
    reply: "Check for a second dispatch email.",
    detail: "A refill and a preorder may ship separately. Shopreply could point shoppers to the dispatch email for each parcel and explain when to report a missing item to your team.",
    href: "/solutions/order-tracking",
    Icon: Droplet,
  },
];

function StoreGrid() {
  return (
    <ul className="store-types-grid">
      {stores.map(({ title, label, href, Icon, question, reply, detail }) => (
        <li key={title}>
          <Link className={styles.card} href={href}>
            <span className={styles.icons} aria-hidden="true">
              <ArrowUpRight size={16}/>
              <Icon size={22}/>
            </span>
            <strong><LocalizedText>{title}</LocalizedText></strong>
            <span><LocalizedText>{label}</LocalizedText></span>
            <span className={styles.exchange}>
              <strong><LocalizedText>{question}</LocalizedText></strong>
              <LocalizedText>{reply}</LocalizedText>
            </span>
          </Link>
          <p><LocalizedText>{detail}</LocalizedText></p>
        </li>
      ))}
    </ul>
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
