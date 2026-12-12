import Capabilities from "./capabilities";
import SignupAndIntegrations from "./integrations";
import Hero from "./hero";
import PolicyExample from "./policy-example";
import WorkflowShowcase from "./workflow-showcase";
import SupportHandoff from "./support-handoff";
import StoreTypes from "./store-types";
import SectionReveal from "./section-reveal";

export default function Home() {
  return (
    <div className="home-sections">
      <SectionReveal direction="top" className="section-reveal-hero"><Hero/></SectionReveal>
      <SectionReveal direction="left"><Capabilities/></SectionReveal>
      <SectionReveal direction="right"><PolicyExample/></SectionReveal>
      <SectionReveal direction="bottom"><WorkflowShowcase/></SectionReveal>
      <SectionReveal direction="left"><SupportHandoff/></SectionReveal>
      <SectionReveal direction="right"><StoreTypes/></SectionReveal>
      <SignupAndIntegrations/>
    </div>
  );
}
