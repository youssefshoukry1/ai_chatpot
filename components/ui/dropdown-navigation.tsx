"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, ReactNode } from "react";
import { useEffect, useId, useRef, useState } from "react";

type DropdownLink = {
  label: string;
  description: string;
  href: string;
  Icon: LucideIcon;
};

type NavigationItem = {
  id: string;
  label: string;
  renderMenu?: (close: () => void) => ReactNode;
} & (
  | { href: string; links?: never; featured?: never }
  | { href?: never; links: DropdownLink[]; featured?: DropdownLink }
);

type Props = {
  items: NavigationItem[];
  label: string;
  rtl?: boolean;
  onNavigate?: (href: string) => void;
};

// Same-page anchors must emit hashchange so the overview can select the linked tab.
export function MenuLink(props: ComponentProps<"a"> & { href: string }) {
  const pathname = usePathname();
  return props.href.startsWith(pathname + "#") ? <a {...props}/> : <Link {...props}/>;
}

export function DropdownNavigation({ items, label, rtl, onNavigate }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const id = useId();
  const reduced = useReducedMotion();
  const transition = { duration: reduced ? 0 : .18 };

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) setOpen(null);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <nav
      ref={nav}
      className="nav-links dropdown-navigation"
      aria-label={label}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null);
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !open) return;
        event.preventDefault();
        event.currentTarget.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setOpen(null);
        setHovered(null);
      }}
    >
      <ul className="dropdown-navigation-list">
        {items.map(item => {
          const expanded = item.id === open;
          const featured = item.featured;
          const panelId = id + "-" + item.id;
          const highlight = expanded || hovered === item.id;
          const contents = <>
            {highlight && <motion.span className="dropdown-navigation-highlight" layoutId={reduced ? undefined : id + "-highlight"} transition={transition} />}
            <span className="relative">{item.label}</span>
            {item.links && <ChevronDown size={14} className="dropdown-navigation-chevron" aria-hidden="true" />}
          </>;

          return (
            <li
              className="dropdown-navigation-item"
              key={item.id}
              onPointerEnter={event => {
                if (event.pointerType !== "mouse") return;
                setHovered(item.id);
                setOpen(item.links ? item.id : null);
              }}
              onPointerLeave={event => {
                if (event.pointerType !== "mouse") return;
                setHovered(null);
                if (!event.currentTarget.contains(document.activeElement)) {
                  setOpen(current => current === item.id ? null : current);
                }
              }}
            >
              {item.links ? (
                <button
                  className="dropdown-navigation-trigger"
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={expanded ? panelId : undefined}
                  onClick={event => setOpen(current =>
                    event.detail > 0 && window.matchMedia("(hover: hover)").matches
                      ? item.id
                      : current === item.id ? null : item.id
                  )}
                >{contents}</button>
              ) : (
                <Link className="dropdown-navigation-trigger" href={item.href} onClick={() => setOpen(null)}>{contents}</Link>
              )}

              <AnimatePresence initial={false}>
                {expanded && item.links && (
                  <motion.div
                    key={item.id}
                    id={panelId}
                    className="dropdown-navigation-popover"
                    dir={rtl ? "rtl" : "ltr"}
                    initial={{ opacity: 0, y: reduced ? 0 : -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduced ? 0 : -4, pointerEvents: "none" }}
                    transition={transition}
                  >
                    {item.renderMenu ? item.renderMenu(() => {
                      setOpen(null);
                      setHovered(null);
                    }) : <motion.div className="dropdown-navigation-panel" layoutId={reduced ? undefined : id + "-panel"} transition={transition}>
                      <div className="dropdown-navigation-main">
                        <p className="dropdown-navigation-caption">{item.label}</p>
                      <ul>
                        {item.links.map(({ label: linkLabel, description, href, Icon }) => (
                          <li key={href}>
                            <MenuLink className="dropdown-navigation-link" href={href} onClick={() => {
                              setOpen(null);
                              setHovered(null);
                              onNavigate?.(href);
                            }}>
                              <span className="dropdown-navigation-icon"><Icon size={18} aria-hidden="true"/></span>
                              <span><strong>{linkLabel}</strong><small>{description}</small></span>
                            </MenuLink>
                          </li>
                        ))}
                      </ul>
                      </div>
                      {featured && (
                        <Link className="dropdown-navigation-feature" href={featured.href} onClick={() => {
                          setOpen(null);
                          setHovered(null);
                          onNavigate?.(featured.href);
                        }}>
                          <featured.Icon size={21} aria-hidden="true"/>
                          <strong>{featured.label}</strong>
                          <small>{featured.description}</small>
                          <ArrowUpRight size={17} aria-hidden="true"/>
                        </Link>
                      )}
                    </motion.div>}
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
