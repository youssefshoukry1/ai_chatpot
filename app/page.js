import GettingStarted from "./getting-started";
import DashboardPreview from "./dashboard-preview";
import Capabilities from "./capabilities";
import SignupAndIntegrations from "./integrations";
import Hero from "./hero";
import WorkflowShowcase from "./workflow-showcase";
import SecurityPrivacy from "./security-privacy";
import SupportHandoff from "./support-handoff";
import StoreTypes from "./store-types";
import SectionReveal from "./section-reveal";

export default function Home() {
  return (
    <div className="home-sections">
      <SectionReveal direction="top" className="section-reveal-hero"><Hero/></SectionReveal>
      <DashboardPreview/>
      <GettingStarted/>
      <Capabilities/>
      <WorkflowShowcase/>
      <SupportHandoff/>
      <SecurityPrivacy/>
      <StoreTypes/>
      <SignupAndIntegrations/>
    </div>
  );
}
