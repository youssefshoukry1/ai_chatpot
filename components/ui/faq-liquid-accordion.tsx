"use client"
import * as React from "react"
import { useLandingLanguage } from "../../app/landing-language"
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Minus, Plus, Search, X } from "lucide-react"

export interface FaqItem {
  id: string
  question: string
  answer: string
  link?: { label: string; href: string }
}

export interface FaqLiquidAccordionProps {
  items: FaqItem[]
  title?: string
  subtitle?: string
  /** Id of the item that starts open. */
  defaultOpenId?: string
  compact?: boolean
  className?: string
}

const LAVENDER = "#a88ce1"
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/** Wraps matches in a marker that paints itself in with a sweep. */
function Marked({ text, terms }: { text: string; terms: string[] }) {
  const reduce = useReducedMotion()
  if (!terms.length) return <>{text}</>
  const re = new RegExp(`(${terms.map(esc).join("|")})`, "ig")
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 ? (
          <motion.mark key={i} initial={{ backgroundSize: reduce ? "100% 100%" : "0% 100%" }} animate={{ backgroundSize: "100% 100%" }} transition={{ duration: 0.45, delay: 0.05 * (i / 2) }}
            className="rounded-[3px] bg-transparent px-0.5 text-faq-ink [box-decoration-break:clone]" style={{ backgroundImage: `linear-gradient(90deg,color-mix(in oklab,${LAVENDER} 55%,transparent),color-mix(in oklab,var(--faq-accent) 40%,transparent))`, backgroundRepeat: "no-repeat" }}>
            {part}
          </motion.mark>
        ) : <React.Fragment key={i}>{part}</React.Fragment>,
      )}
    </>
  )
}

/** Words fade in out of a blur, one after another. */
function Words({ text, terms, link }: { text: string; terms: string[]; link?: FaqItem["link"] }) {
  const reduce = useReducedMotion()
  const parts = text.split(link ? new RegExp(`(${esc(link.label)}|\\s+)`) : /(\s+)/)
  return (
    <>
      {parts.map((part, i) => {
        if (!part.trim()) return <React.Fragment key={i}>{part}</React.Fragment>
        const marked = <Marked text={part} terms={terms} />
        const content = link && part === link.label ? <a href={link.href} className="font-medium text-faq-accent underline">{marked}</a> : marked
        if (reduce) return <span key={i} className="inline-block" style={{ opacity: 1, filter: "blur(0px)", transform: "none" }}>{content}</span>
        return (
          <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 4, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.26, delay: 0.1 + i * 0.007 }}>
            {content}
          </motion.span>
        )
      })}
    </>
  )
}

export function FaqLiquidAccordion({
  items,
  title = "Questions, answered",
  subtitle = "Type to find the one you need.",
  defaultOpenId,
  compact = false,
  className,
}: FaqLiquidAccordionProps) {
  const { german, t } = useLandingLanguage()
  const reduce = useReducedMotion()
  const uid = React.useId()
  const [open, setOpen] = React.useState<string | null>(defaultOpenId ?? null)
  const [query, setQuery] = React.useState("")
  const terms = query.trim().split(/\s+/).filter(Boolean)
  const matchers = terms.map(term => new RegExp(esc(term), "i"))
  const shown = items.map(item => ({
    ...item,
    question: t(item.question),
    answer: t(item.answer),
    link: item.link && { ...item.link, label: t(item.link.label) },
  })).filter(item => matchers.every(matcher => matcher.test(`${item.question} ${item.answer}`)))
  const headings = React.useRef<Record<string, HTMLButtonElement | null>>({})

  function handleNavigation(event: React.KeyboardEvent, index: number) {
    const next = event.key === "ArrowDown" ? index + 1
      : event.key === "ArrowUp" ? index - 1
      : event.key === "Home" ? 0
      : event.key === "End" ? shown.length - 1 : null
    if (next === null) return
    event.preventDefault()
    headings.current[shown[(next + shown.length) % shown.length].id]?.focus()
  }

  return (
    <section className={["faq-liquid", compact && "faq-compact", className].filter(Boolean).join(" ")} aria-labelledby={`${uid}-title`}>
      <div className="faq-liquid-sidebar">
        <p className="faq-liquid-kicker">{t("Support & FAQ")}</p>
        <h2 id={`${uid}-title`}>{t(title)}</h2>
        <p className="faq-liquid-intro">{t(subtitle)}</p>

        <div className="faq-liquid-search">
          <label htmlFor={`${uid}-search`} className="sr-only">{t("Search questions")}</label>
          <Search size={18} aria-hidden="true"/>
          <input id={`${uid}-search`} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={t('Search, for example "returns"')} autoComplete="off"/>
          {query && (
            <button type="button" aria-label={t("Clear search")} onClick={() => {
              setQuery("")
              document.getElementById(`${uid}-search`)?.focus()
            }}><X size={16} aria-hidden="true"/></button>
          )}
        </div>
        <p aria-live="polite" className="sr-only">{terms.length > 0 && (german
          ? `${shown.length} von ${items.length} Fragen passen zur Suche`
          : `${shown.length} of ${items.length} questions match`)}</p>
        {!compact && <aside className="faq-liquid-support">
          <h3>{t("Still have questions?")}</h3>
          <p>{t("Leave your store email to hear from Shopreply.")}</p>
          <a href="/#waitlist">{t("Join the waitlist")} <ArrowRight size={16} aria-hidden="true"/></a>
        </aside>}
      </div>

      <div className="faq-liquid-results">
        <LayoutGroup id={uid}>
          <motion.ul layout={!reduce}>
            <AnimatePresence initial={false}>
              {shown.map((item, index) => {
                const isOpen = open === item.id
                const questionId = `${uid}-question-${item.id}`
                const answerId = `${uid}-answer-${item.id}`
                return (
                  <motion.li key={item.id} layout={reduce ? false : "position"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.18 }}>
                    {isOpen && <motion.span className="faq-liquid-indicator" layoutId={reduce ? undefined : "faq-active"} aria-hidden="true" transition={{ duration: 0.25 }}/>}
                    <h3>
                      <button
                        ref={node => { headings.current[item.id] = node }}
                        type="button"
                        id={questionId}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setOpen(isOpen ? null : item.id)}
                        onKeyDown={event => handleNavigation(event, index)}
                      >
                        <span><Marked text={item.question} terms={terms}/></span>
                        {isOpen ? <Minus size={20} aria-hidden="true"/> : <Plus size={20} aria-hidden="true"/>}
                      </button>
                    </h3>
                    <div id={answerId} aria-hidden={!isOpen} inert={!isOpen}>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="faq-liquid-answer"
                            role="region"
                            aria-labelledby={questionId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.24, ease: "easeOut" }}
                          >
                            <p><Words text={item.answer} terms={terms} link={item.link}/></p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
        {shown.length === 0 && <p className="faq-liquid-empty">{t("No questions match")} “{query}”. {t("Try a different search.")}</p>}
      </div>
    </section>
  )
}
