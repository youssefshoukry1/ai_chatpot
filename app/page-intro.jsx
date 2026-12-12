import { LocalizedText } from "./landing-language";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PageIntro({ label, title, description, actions = [] }) {
  return (
    <header className="site-page-intro">
      <p className="site-page-label"><LocalizedText>{label}</LocalizedText></p>
      <h1><LocalizedText>{title}</LocalizedText></h1>
      <p className="site-page-description"><LocalizedText>{description}</LocalizedText></p>
      {actions.length > 0 && (
        <div className="site-page-actions">
          {actions.map(({ label, href }) => (
            <Link key={href} href={href}><LocalizedText>{label}</LocalizedText><ArrowRight size={16} aria-hidden="true"/></Link>
          ))}
        </div>
      )}
    </header>
  );
}
