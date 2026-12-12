import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PageIntro({ label, title, description, actions = [] }) {
  return (
    <header className="site-page-intro">
      <p className="site-page-label">{label}</p>
      <h1>{title}</h1>
      <p className="site-page-description">{description}</p>
      {actions.length > 0 && (
        <div className="site-page-actions">
          {actions.map(({ label, href }) => (
            <Link key={href} href={href}>{label}<ArrowRight size={16} aria-hidden="true"/></Link>
          ))}
        </div>
      )}
    </header>
  );
}
