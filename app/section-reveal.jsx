"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";

export default function SectionReveal({ direction, children, className = "" }) {
  const ref = useRef(null);
  const entered = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  return (
    <div ref={ref} className={`section-reveal ${className}`.trim()} data-direction={direction} data-entered={entered}>
      {children}
    </div>
  );
}
