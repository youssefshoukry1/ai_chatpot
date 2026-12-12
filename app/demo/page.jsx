import Demo from "../demo";
import PageIntro from "../page-intro";

export const metadata = { title: "Live Demo | Shopreply" };

export default function DemoPage() {
  return (
    <div className="site-page">
      <PageIntro label="Live demo" title="Try Shopreply with a sample store" description="Ask about shipping, returns, or tracking. Open Edit demo answers to try your own wording."/>
      <div className="site-page-demo"><Demo answersOpen/></div>
    </div>
  );
}
