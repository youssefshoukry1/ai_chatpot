"use client";

import { LocalizedText } from "./landing-language";
import { ArrowRight, Check, ChevronRight, LockKeyhole, MessageSquare } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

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

const scrollPause = 520;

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
  const [hasSelectedTopic, setHasSelectedTopic] = useState(false);
  const reduceMotion = useReducedMotion();
  const stageRef = useRef(null);
  const topicsRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const topicList = topicsRef.current;
    let frame = 0;
    let lastStep = 0;
    let pauseUntil = 0;

    function getScrollPosition() {
      const { position, top } = getComputedStyle(stage);
      const sticky = position === "sticky";
      const region = (sticky ? stage.parentElement : topicList).getBoundingClientRect();
      const start = sticky ? parseFloat(top) : window.innerHeight * 0.55;
      const distance = Math.max(1, sticky ? region.height - stage.offsetHeight : region.height);
      return { sticky, offset: start - region.top, distance };
    }

    function updateStep(selectTopic) {
      const { offset, distance } = getScrollPosition();
      const progress = offset / distance;
      const step = Math.max(0, Math.min(topics.length - 1, Math.floor(progress * topics.length)));

      if (selectTopic && step !== lastStep) {
        setHasSelectedTopic(true);
        setActiveId(topics[step].id);
      }
      lastStep = step;
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        updateStep(true);
      });
    }

    function onWheel(event) {
      if (event.ctrlKey || event.shiftKey || !event.cancelable || event.deltaY === 0 || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      if (event.deltaY < 0) {
        pauseUntil = 0;
        return;
      }

      const { sticky, offset, distance } = getScrollPosition();
      if (!sticky || offset >= distance) return;

      const deltaUnit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      if (offset + event.deltaY * deltaUnit < 0) return;

      const now = performance.now();
      if (offset >= 0 && now < pauseUntil) {
        event.preventDefault();
        return;
      }

      const stepDistance = distance / topics.length;
      const nextStep = offset < 0 ? 0 : Math.floor(offset / stepDistance) + 1;
      if (nextStep >= topics.length) return;

      event.preventDefault();
      pauseUntil = now + scrollPause;
      // Land just inside the next step so scroll rounding cannot select the previous one.
      window.scrollBy({ top: nextStep * stepDistance - offset + 2, behavior: "instant" });
    }

    function syncTopic() {
      const id = window.location.hash.slice(1);
      const linkedTopic = topics.find(topic => topic.id === id);
      if (linkedTopic) setActiveId(linkedTopic.id);
      updateStep(!linkedTopic);
    }

    syncTopic();
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", syncTopic);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", syncTopic);
    };
  }, []);

  return (
    <section className="capabilities" id="policies" aria-labelledby="capabilities-heading">
      <div className="capabilities-track">
        <div className="capabilities-wrap" ref={stageRef}>
          <p className="cap-kicker"><LocalizedText>{"Platform capabilities"}</LocalizedText></p>
          <h2 id="capabilities-heading"><LocalizedText>{"One platform for every customer request"}</LocalizedText> <span><LocalizedText>{"From shipping and returns to order tracking."}</LocalizedText></span></h2>
          <div className="capabilities-grid">
            <div className="cap-topics" ref={topicsRef} role="group" aria-label="Support topics">
              {topics.map((topic, index) => {
                const selected = topic.id === activeId;
                const Indicator = selected ? ArrowRight : ChevronRight;

                return (
                  <button key={topic.id} id={topic.id} type="button" className="cap-topic" aria-pressed={selected} aria-controls="cap-ticket-preview" onClick={() => {
                    if (!selected) setHasSelectedTopic(true);
                    setActiveId(topic.id);
                    window.history.replaceState(window.history.state, "", "#" + topic.id);
                  }}>
                    {selected && (
                      <motion.span
                        className="cap-topic-indicator"
                        aria-hidden="true"
                        layoutId={reduceMotion ? undefined : "cap-topic-indicator"}
                        transition={{ duration: 0.26, ease: "easeOut" }}
                      />
                    )}
                    <span className="cap-topic-number" aria-hidden="true">0{index + 1}</span>
                    <span className="cap-topic-title"><LocalizedText>{topic.title}</LocalizedText><span className="cap-topic-arrow" aria-hidden="true"><Indicator size={17}/></span></span>
                    <span className="cap-topic-description"><LocalizedText>{topic.description}</LocalizedText></span>
                    {selected && <span className="cap-topic-note"><Check size={13} aria-hidden="true"/><LocalizedText>{topic.note}</LocalizedText></span>}
                  </button>
                );
              })}
            </div>
            <div id="cap-ticket-preview" className="cap-previews" aria-live="polite">
              {topics.map(topic => (
                <TicketPreview key={topic.id} topic={topic} selected={topic.id === activeId} animate={hasSelectedTopic}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
