"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { validPlanChoice } from "./pricing-plans";
import SecurityPrivacy from "./security-privacy";
import { Waitlist } from "./demo";
import FAQ from "./faq";
import SectionReveal from "./section-reveal";
import IntegrationMap from "./integration-map";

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

export default function SignupAndIntegrations() {
  const [platform, setPlatform] = useState(null);
  return <>
    <SectionReveal><IntegrationMap onRegister={setPlatform}/></SectionReveal>
    <SectionReveal><SecurityPrivacy/></SectionReveal>
    <SectionReveal className="section-reveal-faq"><FAQ/></SectionReveal>
    <SectionReveal className="section-reveal-signup">
      <Suspense fallback={<Waitlist/>}>
        <PlanWaitlist platform={platform} onClearPlatform={() => setPlatform(null)}/>
      </Suspense>
    </SectionReveal>
  </>;
}
