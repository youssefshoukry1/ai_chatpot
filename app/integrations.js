"use client";

import { useState } from "react";
import SecurityPrivacy from "./security-privacy";
import Demo from "./demo";
import FAQ from "./faq";
import SectionReveal from "./section-reveal";
import IntegrationMap from "./integration-map";

export default function SignupAndIntegrations() {
  const [platform, setPlatform] = useState(null);
  return <>
    <SectionReveal><IntegrationMap onRegister={setPlatform}/></SectionReveal>
    <SectionReveal><SecurityPrivacy/></SectionReveal>
    <SectionReveal className="section-reveal-faq"><FAQ/></SectionReveal>
    <SectionReveal className="section-reveal-signup">
      <Demo waitlist platform={platform} onClearPlatform={() => setPlatform(null)}/>
    </SectionReveal>
  </>;
}
