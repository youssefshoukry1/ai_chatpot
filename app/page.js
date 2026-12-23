"use client";

import { useState } from "react";
import GettingStarted from "./getting-started";
import DashboardPreview from "./dashboard-preview";
import SignupAndIntegrations from "./integrations";
import Hero from "./hero";
import WorkflowShowcase from "./workflow-showcase";
import SectionReveal from "./section-reveal";

export default function Home() {
  const [store, setStore] = useState("");
  return (
    <div className="home-sections">
      <SectionReveal className="section-reveal-hero"><Hero onPreview={url => setStore(url.hostname)}/></SectionReveal>
      <SectionReveal><WorkflowShowcase/></SectionReveal>
      <SectionReveal><DashboardPreview store={store}/></SectionReveal>
      <SectionReveal><GettingStarted store={store}/></SectionReveal>
      <SignupAndIntegrations/>
    </div>
  );
}
