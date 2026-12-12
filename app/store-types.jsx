import { LocalizedText } from "./landing-language";
import Link from "next/link";
import { ArrowRight, Sparkle } from "lucide-react";
import StoreIllustration from "./store-illustration";

const stores = [
  { title: "Fashion & Apparel", label: "Sizing & Returns", question: "Can I exchange this for a different size?", reply: "Unused items can be exchanged within 30 days of delivery.", href: "/solutions/returns", tone: "ink" },
  { title: "Home & Living", label: "Delivery & Assembly", question: "How much does shipping cost for this item?", reply: "Standard shipping is $5 and free on orders of $75 or more.", href: "/solutions/shipping", tone: "lavender" },
  { title: "Beauty & Skincare", label: "Ingredients & Skin", question: "My order shipped. Where can I track it?", reply: "Open the tracking link in your shipping confirmation.", href: "/solutions/order-tracking", tone: "slate" },
];

export default function StoreTypes() {
  return (
    <section className="store-types" aria-labelledby="store-types-heading">
      <div className="store-types-wrap">
        <h2 id="store-types-heading"><LocalizedText>{"Built for the way"}</LocalizedText> <span><LocalizedText>{"you sell."}</LocalizedText></span></h2>
        <p><LocalizedText>{"Explore the questions shoppers ask in stores like yours."}</LocalizedText></p>
        <ul className="store-types-grid">
          {stores.map(({ title, label, question, reply, href, tone }) => (
            <li key={href}>
              <Link className="store-type-link" href={href} data-tone={tone}>
                <div className="store-type-art">
                  <span className="store-type-badge"><Sparkle size={12} fill="currentColor" aria-hidden="true"/><LocalizedText>{label}</LocalizedText></span>
                  <StoreIllustration tone={tone}/>
                  <div className="store-type-exchange">
                    <p className="store-type-question">“<LocalizedText>{question}</LocalizedText>”</p>
                    <p className="store-type-reply"><LocalizedText>{reply}</LocalizedText></p>
                  </div>
                </div>
                <div className="store-type-caption">
                  <h3><LocalizedText>{title}</LocalizedText></h3>
                  <span className="store-type-arrow" aria-hidden="true"><ArrowRight size={15}/></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
