"use client";

import { useRef, useState } from "react";
import { LocalizedText, useLandingLanguage } from "./landing-language";
import Link from "next/link";
import { ArrowRight, ChevronDown, Sparkle, X } from "lucide-react";
import StoreIllustration from "./store-illustration";

const stores = [
  { title: "Fashion & Apparel", label: "Sizing & Returns", question: "Can I exchange this for a different size?", reply: "Unused items can be exchanged within 30 days of delivery.", href: "/solutions/returns", tone: "ink" },
  { title: "Home & Living", label: "Delivery & Assembly", question: "How much does shipping cost for this item?", reply: "Standard shipping is $5 and free on orders of $75 or more.", href: "/solutions/shipping", tone: "lavender" },
  { title: "Beauty & Skincare", label: "Ingredients & Skin", question: "My order shipped. Where can I track it?", reply: "Open the tracking link in your shipping confirmation.", href: "/solutions/order-tracking", tone: "slate" },
];

const industries = [
  { art: "Landmark", tone: "ink", label: "Policy details", title: "Finance & Insurance", question: "Where can I find my policy number?", reply: "Look at the top of your policy document or open your account and select Policies." },
  { art: "Newspaper", tone: "lavender", label: "Digital access", title: "Media & Publishing", question: "How do I read a digital issue?", reply: "Sign in with your subscription email and open the issue in your library." },
  { art: "Factory", tone: "slate", label: "Bulk orders", title: "Industry, Construction & Manufacturing", question: "Can I get a quote for a bulk order?", reply: "Send the item numbers, quantities and delivery address to our sales team." },
  { art: "Plane", tone: "ink", label: "Booking changes", title: "Tourism, Leisure & Regions", question: "Can I change my arrival date?", reply: "Open your booking and select Change dates to check availability." },
  { art: "Sun", tone: "lavender", label: "Meter readings", title: "Energy & Infrastructure", question: "Where do I submit a meter reading?", reply: "Open Meter readings in your customer portal and enter the reading and date." },
  { art: "GraduationCap", tone: "slate", label: "Course schedules", title: "Education & Universities", question: "How do I find my course schedule?", reply: "Select the current semester under My courses, then open the calendar." },
  { art: "Users", tone: "ink", label: "Applications", title: "HR & Recruiting", question: "How can I check my application status?", reply: "Follow the link in your confirmation email to open your application." },
  { art: "ShoppingCart", tone: "lavender", label: "Order tracking", title: "E-commerce", question: "How do I track my package?", reply: "Use the tracking link in your shipping confirmation email." },
];

function StoreGrid({ items, onPreview }) {
  return (
    <ul className="store-types-grid">
      {items.map(item => {
        const { title, label, href, tone, art } = item;
        const Card = href ? Link : "button";
        const props = href ? { href } : { type: "button", "aria-haspopup": "dialog", onClick: () => onPreview(item) };
        return (
          <li key={title}>
            <Card className="store-type-link" data-tone={tone} {...props}>
              <span className="store-type-art">
                <span className="store-type-badge"><Sparkle size={12} fill="currentColor" aria-hidden="true"/><LocalizedText>{label}</LocalizedText></span>
                <StoreIllustration tone={art ?? tone}/>
                <Exchange item={item}/>
              </span>
              <span className="store-type-caption">
                <strong><LocalizedText>{title}</LocalizedText></strong>
                <span className="store-type-arrow" aria-hidden="true"><ArrowRight size={15}/></span>
              </span>
            </Card>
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
  const { german } = useLandingLanguage();
  const dialog = useRef(null);
  const [selected, setSelected] = useState(industries[0]);
  return (
    <section className="store-types" aria-labelledby="store-types-heading">
      <div className="store-types-wrap">
        <h2 id="store-types-heading"><LocalizedText>{"Built for the way"}</LocalizedText> <span><LocalizedText>{"you sell."}</LocalizedText></span></h2>
        <p><LocalizedText>{"Explore the questions shoppers ask in stores like yours."}</LocalizedText></p>
        <StoreGrid items={stores}/>
        <details className="store-more">
          <summary>
            <span><LocalizedText>{"See more"}</LocalizedText></span>
            <span><LocalizedText>{"See less"}</LocalizedText></span>
            <ChevronDown size={17} aria-hidden="true"/>
          </summary>
          <StoreGrid items={industries} onPreview={item => {
            setSelected(item);
            dialog.current.showModal();
          }}/>
        </details>
        <dialog ref={dialog} className="store-dialog store-type-link" data-tone={selected.tone} aria-labelledby="industry-title">
          <button type="button" aria-label={german ? "Schließen" : "Close"} onClick={() => dialog.current.close()}><X size={20}/></button>
          <h3 id="industry-title"><LocalizedText>{selected.title}</LocalizedText></h3>
          <Exchange item={selected}/>
        </dialog>
      </div>
    </section>
  );
}
