"use client";

import { useContext } from "react";
import SecurityPrivacy from "./security-privacy";
import { RegisterPlatform } from "./waitlist-layout";
import FAQ from "./faq";
import SectionReveal from "./section-reveal";
import IntegrationMap from "./integration-map";
import Industries from "./industries";

export default function SignupAndIntegrations() {
  const setPlatform = useContext(RegisterPlatform);
  return <>
    <SectionReveal><IntegrationMap onRegister={setPlatform}/></SectionReveal>
    <SectionReveal><Industries/></SectionReveal>
    <SectionReveal><SecurityPrivacy/></SectionReveal>
    <SectionReveal className="section-reveal-faq"><FAQ/></SectionReveal>
  </>;
}
