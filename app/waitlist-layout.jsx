"use client";

import { createContext, Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { validPlanChoice } from "./pricing-plans";
import { Waitlist } from "./demo";
import SectionReveal from "./section-reveal";
import VisitorHelp from "./visitor-help";

export const RegisterPlatform = createContext(null);
function PlanWaitlist(props) {
  const params = useSearchParams();
  const plan = params.get("plan");
  const billingPeriod = params.get("billingPeriod");
  const choice = validPlanChoice(plan, billingPeriod) ? { plan, billingPeriod } : null;

  function clearChoice() {
    const url = new URL(window.location.href);
    url.searchParams.delete("plan");
    url.searchParams.delete("billingPeriod");
    window.history.replaceState(null, "", url);
  }

  return <Waitlist {...props} choice={choice} onClearChoice={clearChoice}/>;
}

export default function WaitlistLayout({ children }) {
  const [platform, setPlatform] = useState(null);
  return (
    <RegisterPlatform.Provider value={setPlatform}>
      {children}
      <div className="home-sections">
        <SectionReveal className="section-reveal-signup">
          <Suspense fallback={<Waitlist/>}>
            <PlanWaitlist platform={platform} onClearPlatform={() => setPlatform(null)}/>
          </Suspense>
        </SectionReveal>
      </div>
      <VisitorHelp/>
    </RegisterPlatform.Provider>
  );
}
