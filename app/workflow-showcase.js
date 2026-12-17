"use client";

import { useEffect, useState } from "react";
import { LocalizedText, useLandingLanguage } from "./landing-language";
import { BookOpen, CheckCircle2, MessageSquare, Pause, Play, SlidersHorizontal } from "lucide-react";
import Demo from "./demo";

function Workflow({ message, summaries, waiting, autoplay, togglePreview, stopPreview, disabled, children }) {
  const { t } = useLandingLanguage();
  const [checking, setChecking] = useState(false);
  useEffect(() => {
    setChecking(false);
    if (!waiting) return;
    const timer = setTimeout(() => setChecking(true), autoplay ? 550 : 350);
    return () => clearTimeout(timer);
  }, [message, waiting, autoplay]);

  const active = !message ? -1 : !waiting ? 2 : checking ? 1 : 0;
  const steps = [
    { title: "Shopper question", detail: t(message?.input), Icon: MessageSquare },
    { title: "Store policy", detail: message?.policy ? summaries.map(t).join(" ") : t("Refer the shopper to the store team."), Icon: BookOpen },
    { title: "Shopreply answer", detail: message?.answer.map(t).join(" "), Icon: CheckCircle2 },
  ];
  const Control = autoplay ? Pause : Play;
  const label = t(autoplay ? "Pause examples" : "Play examples");

  return (
    <article className="workflow-row workflow-row-demo">
      <div className="workflow-copy workflow-timeline">
        <div className="workflow-timeline-heading">
          <h3>{t("How the sample reply works")}</h3>
          <button type="button" onClick={togglePreview} aria-label={label} title={label} disabled={disabled}>
            <Control size={15} fill="currentColor" aria-hidden="true"/>
          </button>
        </div>
        <ol aria-label={t("How the sample reply is produced")}>
          {steps.map(({ title, detail, Icon }, index) => (
            <li key={title} aria-current={index === active ? "step" : undefined} data-complete={index < active}>
              <span className="workflow-timeline-icon"><Icon size={16} aria-hidden="true"/></span>
              <div className="workflow-timeline-step">
                <strong>{t(title)}</strong>
                <p key={detail}>{message ? detail : "—"}</p>
              </div>
            </li>
          ))}
        </ol>
        <a className="workflow-editor-link" href="#demo-answers" onClick={() => {
          stopPreview();
          document.getElementById("demo-answers")?.setAttribute("open", "");
        }}><SlidersHorizontal size={15} aria-hidden="true"/> {t("Edit demo answers")}</a>
      </div>
      <div className="workflow-visual workflow-chat">{children}</div>
    </article>
  );
}

export default function WorkflowShowcase() {
  return (
    <section className="workflow-showcase" aria-labelledby="policy-example-heading">
      <div className="wrap">
        <header className="workflow-heading">
          <h2 id="policy-example-heading"><LocalizedText>{"Try it with your store policies"}</LocalizedText></h2>
          <p><LocalizedText>{"Change the sample shipping answer, then ask the same question to see how the reply changes."}</LocalizedText></p>
        </header>
        <Demo Workflow={Workflow}/>
      </div>
    </section>
  );
}
