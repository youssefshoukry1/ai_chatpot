"use client";

import { LocalizedText, useLandingLanguage } from "./landing-language";
import { useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { pricingPlans } from "./pricing-plans";
import { platformNames } from "./waitlist-platforms";
import { damagedOrderReply, shippingReply } from "./support-replies";
import { ArrowRight, Check, Ellipsis, Mail, MapPin, MessageSquare, RotateCcw, Send, Sparkles } from "lucide-react";

const topics = [
  { title: "Shipping", summary: "Standard delivery: 3–5 business days. Free shipping over $75.", Icon: Sparkles, question: "How long does shipping take?", match: /\b(ship\w*|deliver\w*|arrival|versand\w*|lieferzeit\w*)\b|\bwhen\b.*\barrive\b|\bwann\b.*\b(?:kommt|ankommen)\b/i, answer: shippingReply },
  { title: "Returns", summary: "Unused items are eligible for return within 30 days of delivery.", Icon: RotateCcw, question: "What is your return policy?", match: /\b(return\w*|refund\w*|exchange\w*|retour\w*|rückgab\w*|zurückgeb\w*|umtausch\w*|erstatt\w*)\b/i, answer: "You can return unused items within 30 days of delivery. Reply to your order confirmation to get started." },
  { title: "Tracking", summary: "Open the tracking link in your shipping confirmation.", Icon: MapPin, question: "Where is my order?", match: /\b(track\w*|sendungsverfolg\w*|sendungsnummer\w*|verfolgen)\b/i, answer: "Use the tracking link in your shipping confirmation email. If you haven't received it, reply to your order confirmation for help." },
];

const initialConversation = [{ input: topics[0].question, answer: [topics[0].answer], policy: true, time: "10:24 AM" }];

export function Waitlist({ platform = null, onClearPlatform = undefined, inline = false, choice = null, onClearChoice = undefined }) {
  const emailId = useId();
  const { german, t } = useLandingLanguage();
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [joined, setJoined] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: new FormData(form).get("email"), ...(platform ? { platform } : {}), ...choice }),
      });
      const result = await response.json();
      setStatus(result.message);
      if (response.ok) {
        form.reset();
        setJoined(true);
        onClearPlatform?.();
      }
    } catch {
      setStatus("We couldn't save your email. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const form = (
    <form className="signup-form" onSubmit={submit}>
      {choice && (
        <div className="signup-platform">
          <span className="signup-platform-badge" role="status">
            <Check size={14} aria-hidden="true"/>
            {german ? "Tarifwunsch" : "Plan preference"} · {pricingPlans[choice.plan].name} · {t(choice.billingPeriod === "yearly" ? "Yearly" : "Monthly")}
          </span>
          {!joined && <button type="button" disabled={sending} onClick={onClearChoice}>{t("Remove")}</button>}
        </div>
      )}
      {platform && (
        <div className="signup-platform" key={platform}>
          <span className="signup-platform-badge" role="status">
            <Check size={14} aria-hidden="true"/>
            <span><LocalizedText>{"Integration interest:"}</LocalizedText> <strong>{platformNames[platform]}</strong></span>
          </span>
          <button type="button" onClick={event => {
            event.currentTarget.form.elements.namedItem("email")?.focus({ preventScroll: true });
            onClearPlatform?.();
          }}><LocalizedText>{"Remove"}</LocalizedText></button>
        </div>
      )}
      <div className="signup-fields">
        <label className="signup-email" htmlFor={emailId}>
          <Mail size={17} aria-hidden="true"/>
          <span className="sr-only"><LocalizedText>{"Store email address"}</LocalizedText></span>
          <input id={emailId} name="email" type="email" autoComplete="email" placeholder={t("Enter your store email…")} maxLength={254} required onChange={() => {
            if (!joined) return;
            setJoined(false);
            setStatus("");
          }}/>
        </label>
        <button type="submit" className="primary signup-button" data-joined={joined} disabled={sending || joined}>
          {joined ? <>{t("Joined")} <Check size={16} aria-hidden="true"/></> : <>{t(sending ? "Joining…" : "Join the waitlist")} <ArrowRight size={16} aria-hidden="true"/></>}
        </button>
      </div>
      <div className="signup-status" data-joined={joined} role="status">{german && status.startsWith("You're on the waitlist. Your interest in ")
        ? `Du stehst auf der Warteliste. Dein Interesse an ${status.slice("You're on the waitlist. Your interest in ".length, -" was recorded.".length)} wurde gespeichert.`
        : t(status)}</div>
      {(!status || inline) && <p className="signup-note">
        {!status && <LocalizedText>{"No credit card required."}</LocalizedText>}
        {inline && <>
          {!status && (german ? " Oder " : " Or ")}
          <a className="hero-demo-link" href="#demo">{german ? "Live-Demo ausprobieren" : "Try the live demo"} &rarr;</a>
        </>}
      </p>}
    </form>
  );

  if (inline) return <div className="hero-waitlist">{form}</div>;

  return (
    <section id="waitlist" className="signup-section" aria-labelledby="waitlist-heading">
      <div className="signup-panel">
        <p className="signup-kicker"><Sparkles size={13} aria-hidden="true"/> <LocalizedText>{"Early Access Beta"}</LocalizedText></p>
        <h2 id="waitlist-heading">{german ? "Gemeinsam mit Shopbetreibern entwickeln" : "Built with store owners"}</h2>
        <p className="signup-lede">{german ? "Was kostet dein Team Zeit? Was möchtest du selbst entscheiden? In der geplanten Beta soll dein Feedback unsere nächsten Schritte mitbestimmen. Trag dich bei Interesse auf die Warteliste ein." : "What slows your team down? Which decisions do you want to keep? We’re planning a beta to learn from store owners and use their feedback to decide what to build next. Join the waitlist to express interest."}</p>
        {form}
      </div>
    </section>
  );
}


const previewDuration = 6500;

function Chat({ store = "", answersOpen = false, initialQuestion = "", autoplayExamples = true, Workflow }) {
  const { german, t } = useLandingLanguage();
  const [messages, setMessages] = useState(initialQuestion ? [] : initialConversation);
  const [draft, setDraft] = useState("");
  const [answers, setAnswers] = useState(() => topics.map(topic => topic.answer));
  const threadRef = useRef(null);
  const nextTopic = useRef(0);
  const sentInitialQuestion = useRef(false);
  const [autoplay, setAutoplay] = useState(autoplayExamples && !initialQuestion);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const [previewRun, setPreviewRun] = useState(0);
  const [streamAnswer, setStreamAnswer] = useState(null);
  const [visibleAnswer, setVisibleAnswer] = useState("");
  const streaming = streamAnswer !== null;

  useEffect(() => {
    if (streamAnswer === null) return;
    if (reducedMotion) {
      setStreamAnswer(null);
      return;
    }

    const words = streamAnswer.answer.map(t).join(" ").match(/\S+\s*/g) ?? [];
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
  }, [streamAnswer, t, reducedMotion]);

  useEffect(() => {
    const thread = threadRef.current;
    if (thread) thread.scrollTop = thread.scrollHeight;
  }, [messages, visibleAnswer, streaming]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(preference.matches);
    syncMotion();
    preference.addEventListener("change", syncMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= .35), { threshold: .35 });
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
      const answer = [answers[index].trim() || topic.answer];
      nextTopic.current = (index + 1) % topics.length;
      setVisibleAnswer("");
      setMessages([{ input: topic.question, answer, policy: true, time: "10:24 AM" }]);
      setStreamAnswer({ answer, delay: Workflow ? 1250 : 650 });
      setPreviewRun(value => value + 1);
      timer = window.setTimeout(playNext, previewDuration);
    }

    timer = window.setTimeout(playNext, 550);
    return () => window.clearTimeout(timer);
  }, [answers, autoplay, inView, reducedMotion, Workflow]);

  function stopPreview() {
    if (!autoplay) return;
    setAutoplay(false);
    setStreamAnswer(null);
  }

  function send(question, testTopicIndex = null) {
    const input = question.trim();
    if (!input || (streaming && !autoplay)) return;
    stopPreview();
    const damaged = /\b(damag(?:e|ed)|broken|cracked|defective|beschädigt|defekt|kaputt)\b/i.test(input);
    const tested = testTopicIndex !== null;
    const matched = tested
      ? [answers[testTopicIndex].trim() || topics[testTopicIndex].answer]
      : damaged ? [] : topics.flatMap((topic, index) => topic.match.test(input) ? [answers[index].trim()] : []).filter(Boolean);
    if (!damaged && !matched.length && /\b(order\w*|package\w*|bestellung\w*|paket\w*)\b/i.test(input)) {
      const trackingAnswer = answers[2].trim();
      if (trackingAnswer) matched.push(trackingAnswer);
    }
    const answer = damaged ? [damagedOrderReply] : matched.length ? matched : ["I can help with shipping, returns, and tracking. For other questions, reply to your order confirmation to reach the store."];
    const time = new Intl.DateTimeFormat(german ? "de" : "en", { hour: "numeric", minute: "2-digit" }).format(new Date());
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleAnswer("");
      setStreamAnswer({ answer, delay: Workflow ? 850 : 180 });
    }
    setMessages(previous => [...previous, { input, answer, policy: matched.length > 0, time, tested }]);
    setDraft("");
    if (tested) threadRef.current?.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "instant" : "smooth" });
  }

  const sendInitialQuestion = useEffectEvent(() => send(initialQuestion));
  useEffect(() => {
    if (!initialQuestion || sentInitialQuestion.current) return;
    sentInitialQuestion.current = true;
    sendInitialQuestion();
  }, [initialQuestion]);

  function togglePreview() {
    if (autoplay) stopPreview();
    else setAutoplay(true);
  }

  const chat = (
    <section className="chat shop-chat" id="demo" tabIndex={-1} aria-label={t("Interactive chatbot demo")}>
      <header className="chat-header">
        <span className="shop-chat-mark"><Sparkles size={24} aria-hidden="true"/></span>
        <div className="shop-chat-heading"><strong><LocalizedText>{"Store assistant"}</LocalizedText></strong><small>{store ? <span className="demo-store-name">{store} · {german ? "Beispieldaten" : "Sample data"}</span> : <LocalizedText>{"Live demo · Sample store"}</LocalizedText>}</small></div>
        <span className="shop-chat-status"><LocalizedText>{"Live demo"}</LocalizedText></span>
        <details className="shop-chat-menu">
          <summary aria-label={t("Conversation options")}><Ellipsis size={19} aria-hidden="true"/></summary>
          <div className="shop-chat-menu-panel">
            {!reducedMotion && <button type="button" onClick={event => {
              togglePreview();
              event.currentTarget.closest("details").open = false;
            }}>{t(autoplay ? "Pause examples" : "Play examples")}</button>}
            <button type="button" onClick={event => {
            stopPreview();
            setStreamAnswer(null);
            setVisibleAnswer("");
            setMessages([]);
            setDraft("");
            event.currentTarget.closest("details").open = false;
            }}><LocalizedText>{"Clear conversation"}</LocalizedText></button>
          </div>
        </details>
      </header>
      {autoplay && inView && !reducedMotion && previewRun > 0 && (
        <div className="shop-chat-preview-progress" aria-hidden="true">
          <span key={previewRun} style={{ animationDuration: previewDuration + "ms" }}/>
        </div>
      )}
      <div className="thread" role="log" aria-live={autoplay ? "off" : "polite"} tabIndex={0} aria-label={t("Conversation")} ref={threadRef} onFocus={stopPreview}>
        {messages.length === 0 && <p className="shop-chat-empty"><LocalizedText>{"Ask about shipping, returns, or tracking to start a conversation."}</LocalizedText></p>}
        {messages.map(({ input, answer, policy, time, tested }, index) => {
          const writing = streaming && index === messages.length - 1;
          return (
          <div className="exchange" key={`${previewRun}-${index}`}>
            <div className="shop-chat-question"><p className="bubble shopper">{t(input)}</p><small>{time}</small></div>
            <div className="shop-chat-reply">
              <Sparkles size={20} aria-hidden="true"/>
              <div>
                {writing ? (
                  Workflow && !visibleAnswer
                    ? <span className="workflow-typing" aria-hidden="true"><i/><i/><i/></span>
                    : <p className="bubble shop-chat-stream" aria-hidden="true">{visibleAnswer}<span className="shop-chat-cursor"/></p>
                ) : <p className="bubble" data-tested={tested || undefined}>{answer.map(t).join(" ")}</p>}
                {policy && !writing && <small className="shop-chat-policy"><Check size={13} aria-hidden="true"/> <LocalizedText>{"Answered via Store Policy"}</LocalizedText></small>}
              </div>
            </div>
          </div>
          );
        })}
      </div>
      {streaming && !autoplay && <span className="sr-only" role="status"><LocalizedText>{"Store assistant is writing a reply."}</LocalizedText></span>}
      <div className="topics">
        {topics.map(topic => {
          const Icon = topic.Icon;
          return <button key={topic.title} type="button" disabled={streaming && !autoplay} onClick={() => send(topic.question)}><Icon size={15} aria-hidden="true"/><LocalizedText>{topic.title}</LocalizedText></button>;
        })}
      </div>
      <div className="chat-controls">
        <form className="input-row" onSubmit={event => { event.preventDefault(); send(draft); }}>
          <MessageSquare size={17} className="shop-chat-input-icon" aria-hidden="true"/>
          <input aria-label={t("Your question")} placeholder={t("Type a question…")} value={draft} maxLength={400} onFocus={stopPreview} onChange={event => { stopPreview(); setDraft(event.target.value); }} required/>
          <button className="primary" disabled={streaming && !autoplay}><Send size={16} aria-hidden="true"/> <LocalizedText>{"Send"}</LocalizedText></button>
        </form>
        <details id="demo-answers" open={answersOpen || undefined}>
          <summary onClick={stopPreview}><LocalizedText>{"Edit demo answers"}</LocalizedText></summary>
          {topics.map((topic, index) => (
            <div className="shop-chat-answer-editor" key={topic.title}>
              <label>
                {t(topic.title)}
                <textarea maxLength={500} value={t(answers[index])} onChange={event => {
                  const { value } = event.target;
                  stopPreview();
                  setAnswers(previous => previous.map((answer, position) => position === index ? value : answer));
                }}/>
              </label>
              <button type="button" className="shop-chat-test-answer" disabled={streaming && !autoplay} onClick={() => send(topic.question, index)}>
                {t("Test answer")} <Send size={13} aria-hidden="true"/>
              </button>
            </div>
          ))}
        </details>
      </div>
    </section>
  );

  if (!Workflow) return chat;
  const latest = messages.at(-1);
  return (
    <Workflow
      message={latest}
      summaries={latest?.answer.map(text => topics.find(topic => topic.answer === text)?.summary ?? text)}
      waiting={streaming && !visibleAnswer}
      autoplay={autoplay}
      togglePreview={togglePreview}
      stopPreview={stopPreview}
      disabled={streaming && !autoplay}
    >{chat}</Workflow>
  );
}

export default function Demo({ waitlist = false, platform, onClearPlatform, ...chatProps }) {
  return waitlist ? <Waitlist platform={platform} onClearPlatform={onClearPlatform}/> : <Chat {...chatProps}/>;
}
