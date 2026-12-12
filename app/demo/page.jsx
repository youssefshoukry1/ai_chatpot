import Demo from "../demo";
import PageIntro from "../page-intro";

export const metadata = { title: "Live Demo | Shopreply" };

export default async function DemoPage({ searchParams }) {
  const { question } = await searchParams;
  const initialQuestion = typeof question === "string" ? question.trim().slice(0, 400) : "";
  return (
    <div className="site-page">
      <PageIntro label="Live demo" title="Try Shopreply with a sample store" description="Ask about shipping, returns, or tracking. Open Edit demo answers to try your own wording."/>
      <div className="site-page-demo"><Demo key={initialQuestion} answersOpen={!initialQuestion} initialQuestion={initialQuestion}/></div>
    </div>
  );
}
