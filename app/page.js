import GettingStarted from "./getting-started";
import DashboardPreview from "./dashboard-preview";
import SignupAndIntegrations from "./integrations";
import Hero from "./hero";
import WorkflowShowcase from "./workflow-showcase";
import SectionReveal from "./section-reveal";

export default function Home() {
  return (
    <div className="home-sections">
      <SectionReveal className="section-reveal-hero"><Hero/></SectionReveal>
      <SectionReveal><DashboardPreview/></SectionReveal>
      <SectionReveal><WorkflowShowcase/></SectionReveal>
      <SectionReveal><GettingStarted/></SectionReveal>
      <SignupAndIntegrations/>
    </div>
  );
}
