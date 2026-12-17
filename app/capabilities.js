"use client";

import { LocalizedText } from "./landing-language";
import { ArrowRight, Check, ChevronRight, LockKeyhole, MessageSquare } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const topics = [
  {
    id: "shipping",
    title: "Shipping inquiries",
    description: "Answer questions about delivery times, shipping costs, and regional options using your store policies.",
    note: "Answers follow your store’s shipping policy",
    ticket: "4812",
    order: "SR-2094",
    shopper: "Elena Vance",
    question: "Hi, I ordered the Wool Overcoat yesterday. Can I change the shipping address before it ships?",
    reply: "Your sample order is still awaiting fulfillment. In this example, the address can be updated before the parcel is handed to the carrier.",
    summary: "Order #SR-2094 · Wool Overcoat",
    outcome: "Shipping address updated",
    detail: "482 Oak St, Suite 4B, Brooklyn, NY 11201",
    status: "Status: Pending fulfillment · Carrier: UPS Ground",
  },
  {
    id: "returns",
    title: "Returns & exchanges",
    description: "Explain return windows and eligibility, and tell shoppers how to start a return or exchange.",
    note: "Guide shoppers using your return policy",
    ticket: "4813",
    order: "SR-2095",
    shopper: "Jordan Lee",
    question: "The sweater arrived last week and is too small. Can I exchange it for the next size up?",
    reply: "The sample store accepts exchanges for unused items within 30 days of delivery. Reply to your order confirmation to request the next size up.",
    summary: "Order #SR-2095 · Merino Sweater",
    outcome: "Within the 30-day exchange window",
    detail: "Keep the original tags attached until the store confirms the exchange.",
    status: "Next step: Contact the store to request an exchange",
  },
  {
    id: "order-tracking",
    title: "Order tracking",
    description: "Help shoppers find their tracking link and understand what to do if they’re still waiting for an update.",
    note: "Point shoppers to their shipping confirmation",
    ticket: "4814",
    order: "SR-2096",
    shopper: "Sam Rivera",
    question: "Where can I see the latest update on my order? I couldn’t find the tracking number.",
    reply: "Open the tracking link in your shipping confirmation to see the carrier’s latest update. If the email hasn’t arrived, reply to your order confirmation for help.",
    summary: "Order #SR-2096 · Canvas Tote",
    outcome: "Tracking instructions shared",
    detail: "Check your inbox or spam folder for the shipping confirmation.",
    status: "Next step: Open the carrier’s tracking page",
  },
];


function TicketPreview({ topic, selected, animate }) {
  return (
    <div className="cap-ticket" aria-hidden={!selected} inert={!selected} data-animate={selected && animate}>
      <div className="cap-browser">
        <span className="cap-window-dots" aria-hidden="true"><i/><i/><i/></span>
        <span className="cap-address"><LockKeyhole size={10} aria-hidden="true"/> <LocalizedText>{"shopreply.app / inbox / ticket #"}</LocalizedText>{topic.ticket}</span>
      </div>
      <div className="cap-ticket-header">
        <div><strong><LocalizedText>{"Ticket #"}</LocalizedText>{topic.ticket} · <LocalizedText>{"Order #"}</LocalizedText>{topic.order}</strong> <span><LocalizedText>{"Sample ticket"}</LocalizedText></span></div>
        <small>{topic.shopper}</small>
      </div>
      <div className="cap-thread">
        <div className="cap-customer">
          <p><LocalizedText>{topic.question}</LocalizedText></p>
          <small>10:14 AM</small>
        </div>
        <div className="cap-assistant">
          <span className="cap-chat-icon"><MessageSquare size={16} aria-hidden="true"/></span>
          <div className="cap-response">
            <div className="cap-reply-header"><strong>Shopreply</strong><span><LocalizedText>{"Example response"}</LocalizedText></span></div>
            <p><LocalizedText>{topic.reply}</LocalizedText></p>
            <div className="cap-order">
              <strong><LocalizedText>{topic.summary}</LocalizedText></strong>
              <p><Check size={12} aria-hidden="true"/><LocalizedText>{topic.outcome}</LocalizedText></p>
              <p><LocalizedText>{topic.detail}</LocalizedText></p>
              <small><LocalizedText>{topic.status}</LocalizedText></small>
              <a href="#demo"><LocalizedText>{"Try the live demo"}</LocalizedText> <ArrowRight size={12} aria-hidden="true"/></a>
            </div>
            <small className="cap-example"><LocalizedText>{"Illustrative workflow"}</LocalizedText></small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Capabilities() {
  const [activeId, setActiveId] = useState(topics[0].id);
  const [animate, setAnimate] = useState(false);
  const trackRef = useRef(null);
  const stageRef = useRef(null);

  const entered = useInView(stageRef, { once: true, margin: "0px 0px -12% 0px" });
  const navigate = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const motion = window.matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previousStep;
    let top = 0;
    let distance = 0;

    function syncScroll() {
      frame = 0;
      if (!distance) return;
      const offset = top - track.getBoundingClientRect().top;
      const position = Math.max(0, Math.min(1, offset / distance)) * topics.length;
      const step = Math.min(topics.length - 1, Math.floor(position));
      stage.style.setProperty("--cap-progress", String(position - step));
      if (step === previousStep) return;
      previousStep = step;
      setAnimate(true);
      setActiveId(topics[step].id);
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(syncScroll);
    }

    function measure() {
      // On short screens let the heading scroll away, keeping the ticket in view.
      const available = window.innerHeight - 16;
      const grid = stage.querySelector(".capabilities-grid");
      const pinned = motion.matches && grid.offsetHeight + 76 <= available;
      top = Math.min(76, available - stage.offsetHeight);
      stage.style.setProperty("--cap-top", top + "px");
      track.dataset.pinned = String(pinned);
      distance = pinned ? track.offsetHeight - stage.offsetHeight : 0;
      if (!pinned) previousStep = undefined;
      onScroll();
    }

    function selectTopic(index, fromHash = false) {
      setAnimate(true);
      setActiveId(topics[index].id);
      if (!distance) return;
      const offset = top - track.getBoundingClientRect().top;
      const target = distance * (index + 0.5) / topics.length;
      const inStage = offset >= 0 && offset <= distance;
      window.scrollTo({
        top: window.scrollY + target - offset,
        behavior: inStage && !fromHash ? "instant" : "smooth",
      });
    }

    function syncTopic() {
      const index = topics.findIndex(topic => topic.id === window.location.hash.slice(1));
      if (index >= 0) selectTopic(index, true);
    }

    navigate.current = selectTopic;
    measure();
    syncTopic();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    motion.addEventListener("change", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("hashchange", syncTopic);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("hashchange", syncTopic);
    };
  }, []);

  return (
    <section className="capabilities" id="policies" aria-labelledby="capabilities-heading">
      <div className="capabilities-track" ref={trackRef}>
        <div className="capabilities-wrap" ref={stageRef} data-entered={entered}>
          <p className="cap-kicker"><LocalizedText>{"Platform capabilities"}</LocalizedText></p>
          <h2 id="capabilities-heading"><LocalizedText>{"One platform for every customer request"}</LocalizedText> <span><LocalizedText>{"From shipping and returns to order tracking."}</LocalizedText></span></h2>
          <div className="capabilities-grid">
            <div className="cap-topics" role="group" aria-label="Support topics">
              {topics.map((topic, index) => {
                const selected = topic.id === activeId;
                const Indicator = selected ? ArrowRight : ChevronRight;

                return (
                  <div key={topic.id}>
                  <button id={topic.id} type="button" className="cap-topic" aria-pressed={selected} aria-controls="cap-ticket-preview cap-mobile-preview" onClick={() => {
                    navigate.current(index);
                    window.history.replaceState(window.history.state, "", "#" + topic.id);
                  }}>
                    {selected && <span className="cap-topic-indicator" aria-hidden="true"/>}
                    <span className="cap-topic-number" aria-hidden="true">0{index + 1}</span>
                    <span className="cap-topic-title"><LocalizedText>{topic.title}</LocalizedText><span className="cap-topic-arrow" aria-hidden="true"><Indicator size={17}/></span></span>
                    <span className="cap-topic-description"><LocalizedText>{topic.description}</LocalizedText></span>
                    {selected && <span className="cap-topic-note"><Check size={13} aria-hidden="true"/><LocalizedText>{topic.note}</LocalizedText></span>}
                  </button>
                  {selected && (
                    <div className="cap-mobile-preview" id="cap-mobile-preview" aria-live="polite">
                      <TicketPreview key={topic.id} topic={topic} selected animate={entered && animate}/>
                    </div>
                  )}
                  </div>
                );
              })}
            </div>
            <div id="cap-ticket-preview" className="cap-previews" aria-live="polite">
              {topics.map(topic => (
                <TicketPreview key={topic.id} topic={topic} selected={topic.id === activeId} animate={entered && animate}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
