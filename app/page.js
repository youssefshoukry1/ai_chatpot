import GettingStarted from "./getting-started";
import DashboardPreview from "./dashboard-preview";
import SignupAndIntegrations from "./integrations";
import StoreTypes from "./store-types";
import Hero from "./hero";
import WorkflowShowcase from "./workflow-showcase";
import SectionReveal from "./section-reveal";

export default function Home() {
  return (
    <div className="home-sections">
      <SectionReveal className="section-reveal-hero"><Hero/></SectionReveal>
      <SectionReveal><DashboardPreview/></SectionReveal>
      <SectionReveal><WorkflowShowcase/></SectionReveal>
      <SectionReveal><StoreTypes/></SectionReveal>
      <SectionReveal><GettingStarted/></SectionReveal>
      <SignupAndIntegrations/>
    </div>
  );
}
