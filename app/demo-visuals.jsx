import { CircleCheck } from "lucide-react";
import { useLandingLanguage } from "./landing-language";

export function HeroWaves() {
  return (
    <svg className="hero-waves" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <path key={i} vectorEffect="non-scaling-stroke"
          d={`M-40 ${155 + i * 15} C190 ${150 + i * 4} 220 ${590 + i * 7} 690 450
              M750 210 C1150 ${280 - i * 13} 1210 ${530 - i * 5} 1480 ${405 - i * 14}`}/>
      ))}
    </svg>
  );
}

export function DemoBenefits() {
  const { german } = useLandingLanguage();
  return (
    <ul className="hero-demo-benefits">
      <li><CircleCheck aria-hidden="true"/>{german ? "Demo ohne Anmeldung" : "No sign-up required"}</li>
      <li><CircleCheck aria-hidden="true"/>{german ? "Kein Shop-Zugriff nötig" : "No store access needed"}</li>
    </ul>
  );
}
