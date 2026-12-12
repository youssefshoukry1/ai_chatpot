import FAQ from "../faq";
import PageIntro from "../page-intro";

export const metadata = { title: "Resources | Shopreply" };

export default function ResourcesPage() {
  return (
    <>
      <div className="site-page site-page-resources">
        <PageIntro
          label="Resources"
          title="Get to know Shopreply"
          description="Start with the sample return policy, then try changing an answer in the demo. Below, find answers about early access and platform integrations."
          actions={[{ label: "See how replies work", href: "/#policy-example-heading" }, { label: "Try the demo", href: "/demo" }]}
        />
      </div>
      <FAQ/>
    </>
  );
}
