"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";

export default function SectionReveal({ children, className = "" }) {
  const ref = useRef(null);
  const entered = useInView(ref, { once: true, margin: "0px 0px 12px 0px" });

  return (
    <div ref={ref} className={`section-reveal ${className}`.trim()} data-entered={entered}>
      {children}
    </div>
  );
}
