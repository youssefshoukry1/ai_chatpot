import "./style.css";
import { LandingLanguageProvider } from "./landing-language";
import { Navbar } from "./navbar";
import HalftoneWordmarkFooter from "../components/ui/halftone-wordmark-footer";

const footerColumns = [
  { title: "Platform", links: [
    { label: "Overview", href: "/#overview" },
    { label: "Integrations", href: "/#integrations" },
    { label: "Live Demo", href: "/#demo" },
    { label: "Pricing", href: "/pricing" },
  ] },
  { title: "Solutions", links: [
    { label: "Customer Service", href: "/solutions/teams/customer-service" },
    { label: "Industries", href: "/#industries" },
    { label: "Use Cases", href: "/customers" },
  ] },
  { title: "Resources", links: [
    { label: "FAQ", href: "/#faq" },
    { label: "Security & Privacy", href: "/#security-privacy" },
    { label: "Getting Started", href: "/#getting-started" },
    { label: "Early Access", href: "/#waitlist" },
  ] },
];

export const metadata = { title: "shopreply", description: "Customer support for online stores. Try the interactive demo and join the beta waitlist." };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <LandingLanguageProvider>
          <Navbar/>
          <main>{children}</main>
          <HalftoneWordmarkFooter
            wordmark="shopreply"
            label="Shopreply"
            meta={`© ${new Date().getFullYear()} Shopreply. All rights reserved.`}
            columns={footerColumns}
            palette={{ background: "#121212", ink: "#ececec", warm: "#ababab" }}
            height="auto"
            monoFamily="Arial, Helvetica, sans-serif"
            description="Customer support for your online store."
          />
        </LandingLanguageProvider>
      </body>
    </html>
  );
}
