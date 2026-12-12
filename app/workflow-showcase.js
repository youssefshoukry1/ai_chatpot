"use client";

import { LocalizedText } from "./landing-language";
import { BookOpen, CalendarDays, CheckCircle2, Clock, Link2, MapPin, MessageSquare, Package, PackageSearch, Pause, Play, Repeat2, RotateCcw, SlidersHorizontal, Truck } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import Demo from "./demo";
import { shippingReply } from "./support-replies";

function FeatureCopy({ title, description, points }) {
  return (
    <div className="workflow-copy">
      <h3><LocalizedText>{title}</LocalizedText></h3>
      <p><LocalizedText>{description}</LocalizedText></p>
      <ul>
        {points.map(({ title: point, detail }) => (
          <li key={point}>
            <CheckCircle2 size={17} aria-hidden="true"/>
            <span><strong><LocalizedText>{point}</LocalizedText></strong> <LocalizedText>{detail}</LocalizedText></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const workflowLanes = [
  [["Shipping", Truck], ["Delivery times", Clock], ["Shipping costs", Package], ["Delivery areas", MapPin]],
  [["Returns", RotateCcw], ["Eligibility", CheckCircle2], ["Exchanges", Repeat2], ["Return windows", CalendarDays]],
  [["Order tracking", PackageSearch], ["Order updates", MessageSquare], ["Carrier status", Truck], ["Tracking links", Link2]],
];

function WorkflowMarquee({ paused }) {
  return (
    <div className="workflow-marquee" data-paused={paused} aria-hidden="true">
      {workflowLanes.map((lane, index) => (
        <div className="workflow-lane" key={lane[0][0]} style={{ "--lane-duration": 24 + index * 4 + "s" }}>
          <div className="workflow-lane-track">
            {[false, true].map(duplicate => (
              <div key={String(duplicate)} className="workflow-lane-group" data-duplicate={duplicate}>
                {lane.map(([label, Icon]) => (
                  <span key={label} className="workflow-lane-chip"><Icon size={15}/><LocalizedText>{label}</LocalizedText></span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

const replySteps = [
  { title: "Shopper question", detail: "How long does standard shipping take?", Icon: MessageSquare },
  { title: "Store policy", detail: "Standard delivery: 3–5 business days. Free shipping over $75.", Icon: BookOpen },
  { title: "Shopreply answer", detail: shippingReply, Icon: CheckCircle2 },
];

function ReplyTimeline() {
  const ref = useRef(null);
  const entered = useInView(ref, { once: true, amount: 0.25 });
  const [replay, setReplay] = useState(0);

  return (
    <div className="workflow-copy workflow-timeline" ref={ref}>
      <div className="workflow-timeline-heading">
        <h3><LocalizedText>{"Try it from a shopper’s point of view"}</LocalizedText></h3>
        <button type="button" onClick={() => setReplay(run => run + 1)} aria-label="Replay the reply timeline" title="Replay timeline">
          <RotateCcw size={16} aria-hidden="true"/>
        </button>
      </div>
      <p><LocalizedText>{"Follow the example, then ask a question or edit the sample answers in the live demo."}</LocalizedText></p>
      <ol key={replay} data-play={entered || replay > 0} aria-label="How the sample reply is produced">
        {replySteps.map(({ title, detail, Icon }) => (
          <li key={title}>
            <span className="workflow-timeline-icon"><Icon size={16} aria-hidden="true"/></span>
            <div className="workflow-timeline-step"><strong><LocalizedText>{title}</LocalizedText></strong><p><LocalizedText>{detail}</LocalizedText></p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function WorkflowShowcase() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="workflow-showcase" aria-labelledby="workflow-heading">
      <div className="wrap">
        <header className="workflow-heading">
          <h2 id="workflow-heading"><LocalizedText>{"From store policy to shopper reply"}</LocalizedText></h2>
          <p><LocalizedText>{"See how Shopreply turns your store’s shipping, returns, and tracking policies into answers shoppers can use."}</LocalizedText></p>
        </header>
        <article className="workflow-row">
          <div className="workflow-visual workflow-visual-topics">
            <WorkflowMarquee paused={paused}/>
            <div className="workflow-preview">
              <div className="workflow-preview-title">
                <BookOpen size={18} aria-hidden="true"/> <LocalizedText>{"Sample store policies"}</LocalizedText>
                <button className="workflow-preview-control" type="button" aria-label={paused ? "Resume topic animation" : "Pause topic animation"} onClick={() => setPaused(value => !value)}>
                  {paused ? <Play size={14} aria-hidden="true"/> : <Pause size={14} aria-hidden="true"/>}
                </button>
              </div>
              <dl>
                <div><dt><LocalizedText>{"Shipping"}</LocalizedText></dt><dd><LocalizedText>{"3–5 business days"}</LocalizedText></dd></div>
                <div><dt><LocalizedText>{"Returns"}</LocalizedText></dt><dd><LocalizedText>{"30-day return window"}</LocalizedText></dd></div>
                <div><dt><LocalizedText>{"Tracking"}</LocalizedText></dt><dd><LocalizedText>{"Link in shipping confirmation"}</LocalizedText></dd></div>
              </dl>
              <a href="#demo-answers" onClick={() => document.getElementById("demo-answers")?.setAttribute("open", "")}><SlidersHorizontal size={15} aria-hidden="true"/> <LocalizedText>{"Edit demo answers"}</LocalizedText></a>
            </div>
          </div>
          <FeatureCopy
            title="Start with the policies you already use"
            description="Give shoppers consistent answers about the questions your team hears most."
            points={[
              { title: "Use your own wording.", detail: "Edit the sample answers to reflect your shop’s policies." },
              { title: "Cover the essentials.", detail: "Try shipping, returns, and order tracking in one conversation." },
            ]}
          />
        </article>
        <article className="workflow-row workflow-row-demo">
          <ReplyTimeline/>
          <div className="workflow-visual workflow-chat">
            <Demo/>
          </div>
        </article>
      </div>
    </section>
  );
}
