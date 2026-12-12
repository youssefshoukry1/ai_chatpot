"use client";

import { useEffect, useRef, useState } from "react";
import { platformNames } from "./waitlist-platforms";
import { damagedOrderReply, shippingReply } from "./support-replies";
import { ArrowRight, Check, Ellipsis, Mail, MapPin, MessageSquare, RotateCcw, Send, Sparkles } from "lucide-react";

const topics = [
  { title: "Shipping", Icon: Sparkles, question: "How long does shipping take?", match: /\b(ship\w*|deliver\w*|arrival)\b/i, answer: shippingReply },
  { title: "Returns", Icon: RotateCcw, question: "What is your return policy?", match: /\b(return\w*|refund\w*|exchange\w*)\b/i, answer: "You can return unused items within 30 days of delivery. Reply to your order confirmation to get started." },
  { title: "Tracking", Icon: MapPin, question: "Where is my order?", match: /\b(track\w*|order\w*|package\w*)\b/i, answer: "Use the tracking link in your shipping confirmation email. If you haven't received it, reply to your order confirmation for help." },
];

const initialConversation = [{ input: topics[0].question, answer: topics[0].answer, policy: true, time: "10:24 AM" }];

function Waitlist({ platform, onClearPlatform }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: new FormData(form).get("email"), ...(platform ? { platform } : {}) }),
      });
      const result = await response.json();
      setStatus(result.message);
      if (response.ok) {
        form.reset();
        onClearPlatform?.();
      }
    } catch {
      setStatus("We couldn't save your email. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="waitlist" className="signup-section" aria-labelledby="waitlist-heading">
      <div className="signup-panel">
        <p className="signup-kicker"><Sparkles size={13} aria-hidden="true"/> Early Access Beta</p>
        <h2 id="waitlist-heading">Give your shoppers faster answers.</h2>
        <p className="signup-lede">Join the Shopreply beta and be among the first to try support that uses your store’s own policies.</p>
        <form className="signup-form" onSubmit={submit}>
          {platform && (
            <div className="signup-platform">
              <span>Integration interest: <strong>{platformNames[platform]}</strong></span>
              <button type="button" onClick={onClearPlatform}>Remove</button>
            </div>
          )}
          <div className="signup-fields">
            <label className="signup-email" htmlFor="email">
              <Mail size={17} aria-hidden="true"/>
              <span className="sr-only">Store email address</span>
              <input id="email" name="email" type="email" autoComplete="email" placeholder="Enter your store email…" maxLength={254} required/>
            </label>
            <button type="submit" className="primary signup-button" disabled={sending}>
              {sending ? "Joining…" : "Join the waitlist"} <ArrowRight size={16} aria-hidden="true"/>
            </button>
          </div>
          <div className="signup-status" role="status">{status}</div>
          {!status && <p className="signup-note">No credit card required.</p>}
        </form>
      </div>
    </section>
  );
}


const previewDuration = 6500;

function Chat({ answersOpen = false }) {
  const [messages, setMessages] = useState(initialConversation);
  const [draft, setDraft] = useState("");
  const [answers, setAnswers] = useState(() => topics.map(topic => topic.answer));
  const threadRef = useRef(null);
  const nextTopic = useRef(0);
  const [autoplay, setAutoplay] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [previewRun, setPreviewRun] = useState(0);
  const [streamAnswer, setStreamAnswer] = useState(null);
  const [visibleAnswer, setVisibleAnswer] = useState("");
  const streaming = streamAnswer !== null;

  useEffect(() => {
    if (streamAnswer === null) return;

    const words = streamAnswer.answer.match(/\S+\s*/g) ?? [];
    const wordsPerTick = Math.max(1, Math.ceil(words.length / 80));
    let offset = 0;
    let timer;

    function revealNext() {
      offset += wordsPerTick;
      if (offset >= words.length) {
        setStreamAnswer(null);
        return;
      }
      setVisibleAnswer(words.slice(0, offset).join(""));
      timer = window.setTimeout(revealNext, 52);
    }

    timer = window.setTimeout(revealNext, streamAnswer.delay);
    return () => window.clearTimeout(timer);
  }, [streamAnswer]);

  useEffect(() => {
    const thread = threadRef.current;
    if (thread) thread.scrollTop = thread.scrollHeight;
  }, [messages, visibleAnswer, streaming]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .35 });
    if (threadRef.current) observer.observe(threadRef.current);

    return () => {
      observer.disconnect();
      preference.removeEventListener("change", syncMotion);
    };
  }, []);

  useEffect(() => {
    if (!autoplay || reducedMotion || !inView) return;

    let timer;
    function playNext() {
      const index = nextTopic.current;
      const topic = topics[index];
      const answer = answers[index].trim() || topic.answer;
      nextTopic.current = (index + 1) % topics.length;
      setVisibleAnswer("");
      setMessages([{ input: topic.question, answer, policy: true, time: "10:24 AM" }]);
      setStreamAnswer({ answer, delay: 650 });
      setPreviewRun(value => value + 1);
      timer = window.setTimeout(playNext, previewDuration);
    }

    timer = window.setTimeout(playNext, 550);
    return () => window.clearTimeout(timer);
  }, [answers, autoplay, inView, reducedMotion]);

  function stopPreview() {
    if (!autoplay) return;
    setAutoplay(false);
    setStreamAnswer(null);
  }

  function send(question) {
    const input = question.trim();
    if (!input || (streaming && !autoplay)) return;
    stopPreview();
    const damaged = /\b(damag(?:e|ed)|broken|cracked|defective)\b/i.test(input);
    const matched = damaged ? [] : topics.flatMap((topic, index) => topic.match.test(input) ? [answers[index].trim()] : []).filter(Boolean);
    const answer = damaged ? damagedOrderReply : matched.join(" ") || "I can help with shipping, returns, and tracking. For other questions, reply to your order confirmation to reach the store.";
    const time = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" }).format(new Date());
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleAnswer("");
      setStreamAnswer({ answer, delay: 180 });
    }
    setMessages(previous => [...previous, { input, answer, policy: matched.length > 0, time }]);
    setDraft("");
  }

  return (
    <section className="chat shop-chat" id="demo" tabIndex={-1} aria-label="Interactive chatbot demo">
      <header className="chat-header">
        <span className="shop-chat-mark"><Sparkles size={24} aria-hidden="true"/></span>
        <div className="shop-chat-heading"><strong>Store assistant</strong><small>Live demo · Sample store</small></div>
        <span className="shop-chat-status">Live demo</span>
        <details className="shop-chat-menu">
          <summary aria-label="Conversation options"><Ellipsis size={19} aria-hidden="true"/></summary>
          <div className="shop-chat-menu-panel">
            {!reducedMotion && <button type="button" onClick={event => {
              if (autoplay) stopPreview();
              else setAutoplay(true);
              event.currentTarget.closest("details").open = false;
            }}>{autoplay ? "Pause examples" : "Play examples"}</button>}
            <button type="button" onClick={event => {
            stopPreview();
            setStreamAnswer(null);
            setVisibleAnswer("");
            setMessages([]);
            setDraft("");
            event.currentTarget.closest("details").open = false;
            }}>Clear conversation</button>
          </div>
        </details>
      </header>
      {autoplay && inView && !reducedMotion && previewRun > 0 && (
        <div className="shop-chat-preview-progress" aria-hidden="true">
          <span key={previewRun} style={{ animationDuration: previewDuration + "ms" }}/>
        </div>
      )}
      <div className="thread" role="log" aria-live={autoplay ? "off" : "polite"} tabIndex={0} aria-label="Conversation" ref={threadRef} onFocus={stopPreview}>
        {messages.length === 0 && <p className="shop-chat-empty">Ask about shipping, returns, or tracking to start a conversation.</p>}
        {messages.map(({ input, answer, policy, time }, index) => {
          const writing = streaming && index === messages.length - 1;
          return (
          <div className="exchange" key={index}>
            <div className="shop-chat-question"><p className="bubble shopper">{input}</p><small>{time}</small></div>
            <div className="shop-chat-reply">
              <Sparkles size={20} aria-hidden="true"/>
              <div>
                {writing ? (
                  <p className="bubble shop-chat-stream" aria-hidden="true">{visibleAnswer}<span className="shop-chat-cursor"/></p>
                ) : <p className="bubble">{answer}</p>}
                {policy && !writing && <small className="shop-chat-policy"><Check size={13} aria-hidden="true"/> Answered via Store Policy</small>}
              </div>
            </div>
          </div>
          );
        })}
      </div>
      {streaming && !autoplay && <span className="sr-only" role="status">Store assistant is writing a reply.</span>}
      <div className="topics">
        {topics.map(topic => {
          const Icon = topic.Icon;
          return <button key={topic.title} type="button" disabled={streaming && !autoplay} onClick={() => send(topic.question)}><Icon size={15} aria-hidden="true"/>{topic.title}</button>;
        })}
      </div>
      <div className="chat-controls">
        <form className="input-row" onSubmit={event => { event.preventDefault(); send(draft); }}>
          <MessageSquare size={17} className="shop-chat-input-icon" aria-hidden="true"/>
          <input aria-label="Your question" placeholder="Type a question…" value={draft} maxLength={400} onFocus={stopPreview} onChange={event => setDraft(event.target.value)} required/>
          <button className="primary" disabled={streaming && !autoplay}><Send size={16} aria-hidden="true"/> Send</button>
        </form>
        <details id="demo-answers" open={answersOpen || undefined}>
          <summary onClick={stopPreview}>Edit demo answers</summary>
          {topics.map((topic, index) => <label key={topic.title}>{topic.title}<textarea maxLength={500} value={answers[index]} onChange={event => { const { value } = event.target; stopPreview(); setAnswers(previous => previous.map((answer, position) => position === index ? value : answer)); }}/></label>)}
        </details>
      </div>
    </section>
  );
}

export default function Demo({ waitlist = false, platform, onClearPlatform, answersOpen = false }) {
  return waitlist ? <Waitlist platform={platform} onClearPlatform={onClearPlatform}/> : <Chat answersOpen={answersOpen}/>;
}
