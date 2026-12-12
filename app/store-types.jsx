import Link from "next/link";
import { ArrowRight, Sparkle } from "lucide-react";
import StoreIllustration from "./store-illustration";

const stores = [
  { title: "Fashion & Apparel", label: "Sizing & Returns", question: "Can I exchange this for a different size?", href: "/solutions/returns", tone: "ink" },
  { title: "Home & Living", label: "Delivery & Assembly", question: "How much does shipping cost for this item?", href: "/solutions/shipping", tone: "lavender" },
  { title: "Beauty & Skincare", label: "Ingredients & Skin", question: "My order shipped. Where can I track it?", href: "/solutions/order-tracking", tone: "slate" },
];

export default function StoreTypes() {
  return (
    <section className="store-types" aria-labelledby="store-types-heading">
      <div className="store-types-wrap">
        <h2 id="store-types-heading">Built for the way <span>you sell.</span></h2>
        <p>Explore the questions shoppers ask in stores like yours.</p>
        <ul className="store-types-grid">
          {stores.map(({ title, label, question, href, tone }) => (
            <li key={href}>
              <Link className="store-type-link" href={href} data-tone={tone}>
                <div className="store-type-art">
                  <span className="store-type-badge"><Sparkle size={12} fill="currentColor" aria-hidden="true"/>{label}</span>
                  <StoreIllustration tone={tone}/>
                  <p className="store-type-question">“{question}”</p>
                </div>
                <div className="store-type-caption">
                  <h3>{title}</h3>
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
