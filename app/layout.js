import "./style.css";
import { LandingLanguageProvider } from "./landing-language";
import { Navbar } from "./navbar";
import HalftoneWordmarkFooter from "../components/ui/halftone-wordmark-footer";

const footerColumns = [
  { title: "Product", links: [{ label: "Product overview", href: "/product" }, { label: "Integrations", href: "/#integrations" }] },
  { title: "Resources", links: [{ label: "Live Demo", href: "/demo" }, { label: "FAQ", href: "/resources#faq" }] },
  { title: "Get started", links: [{ label: "Early Access", href: "/#waitlist" }] },
];

export const metadata = { title: "shopreply", description: "Instant answers for your online store." };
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
            height="clamp(290px, 30vw, 560px)"
          />
        </LandingLanguageProvider>
      </body>
    </html>
  );
}
