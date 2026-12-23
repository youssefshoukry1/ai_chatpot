import { Armchair, Droplet, Headphones, PackageX, RotateCcw, Shirt, Truck } from "lucide-react";

export const industries = [
  { slug: "fashion", label: "Fashion & Apparel", de: "Mode & Bekleidung", Icon: Shirt },
  { slug: "beauty", label: "Beauty & Skincare", de: "Kosmetik & Pflege", Icon: Droplet },
  { slug: "electronics", label: "Electronics", de: "Elektronik", Icon: Headphones },
  { slug: "home", label: "Home & Living", de: "Wohnen & Möbel", Icon: Armchair },
].map(item => ({ ...item, href: "/solutions/industries/" + item.slug }));

export const storeSolutions = [
  { label: "Shipping", de: "Versand", hint: "Delivery times and shipping fees", deHint: "Lieferzeiten und Versandkosten", href: "/solutions/shipping", Icon: Truck },
  { label: "Returns", de: "Retouren", hint: "Return windows and eligibility", deHint: "Rückgabefristen und Bedingungen", href: "/solutions/returns", Icon: RotateCcw },
  { label: "Damaged items", de: "Beschädigte Artikel", hint: "How to report a damaged delivery", deHint: "Einen Schaden melden", href: "/solutions/use-cases/damaged-items", Icon: PackageX },
];

export const customerService = {
  label: "Customer service", de: "Kundenservice",
  hint: "When to involve your support team", deHint: "Wann dein Supportteam übernimmt",
  href: "/solutions/teams/customer-service", Icon: Headphones,
};
