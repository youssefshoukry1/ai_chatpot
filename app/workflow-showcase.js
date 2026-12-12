"use client";

import { BookOpen, CalendarDays, CheckCircle2, Clock, Link2, MapPin, MessageSquare, Package, PackageSearch, Pause, Play, Repeat2, RotateCcw, SlidersHorizontal, Truck } from "lucide-react";
import { useState } from "react";
import Demo from "./demo";

function FeatureCopy({ title, description, points }) {
  return (
    <div className="workflow-copy">
      <h3>{title}</h3>
      <p>{description}</p>
      <ul>
        {points.map(({ title: point, detail }) => (
          <li key={point}>
            <CheckCircle2 size={17} aria-hidden="true"/>
            <span><strong>{point}</strong> {detail}</span>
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
                  <span key={label} className="workflow-lane-chip"><Icon size={15}/>{label}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WorkflowShowcase() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="workflow-showcase" aria-labelledby="workflow-heading">
      <div className="wrap">
        <header className="workflow-heading">
          <h2 id="workflow-heading">From store policy to shopper reply</h2>
          <p>See how Shopreply turns your store’s shipping, returns, and tracking policies into answers shoppers can use.</p>
        </header>
        <article className="workflow-row">
          <div className="workflow-visual workflow-visual-topics">
            <WorkflowMarquee paused={paused}/>
            <div className="workflow-preview">
              <div className="workflow-preview-title">
                <BookOpen size={18} aria-hidden="true"/> Sample store policies
                <button className="workflow-preview-control" type="button" aria-label={paused ? "Resume topic animation" : "Pause topic animation"} onClick={() => setPaused(value => !value)}>
                  {paused ? <Play size={14} aria-hidden="true"/> : <Pause size={14} aria-hidden="true"/>}
                </button>
              </div>
              <dl>
                <div><dt>Shipping</dt><dd>3–5 business days</dd></div>
                <div><dt>Returns</dt><dd>30-day return window</dd></div>
                <div><dt>Tracking</dt><dd>Link in shipping confirmation</dd></div>
              </dl>
              <a href="#demo-answers" onClick={() => document.getElementById("demo-answers")?.setAttribute("open", "")}><SlidersHorizontal size={15} aria-hidden="true"/> Edit demo answers</a>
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
          <FeatureCopy
            title="Try it from a shopper’s point of view"
            description="Ask a real question, change the relevant answer, and ask again to see what the assistant says."
            points={[
              { title: "Pick a sample question.", detail: "Use a quick prompt or type your own." },
              { title: "Check the reply.", detail: "Compare it with what you’d tell the shopper yourself." },
            ]}
          />
          <div className="workflow-visual workflow-chat">
            <Demo/>
          </div>
        </article>
      </div>
    </section>
  );
}
