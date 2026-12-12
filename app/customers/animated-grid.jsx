"use client";

import { motion, useReducedMotion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 100, damping: 18 },
  },
};

export function CustomersGrid({ children }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="customers-grid"
      variants={reduceMotion ? undefined : containerVariants}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function CustomerCard({ children }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.article
      className="customers-card"
      variants={reduceMotion ? undefined : cardVariants}
      whileHover={reduceMotion ? undefined : { y: -5, transition: { duration: 0.2 } }}
    >
      {children}
    </motion.article>
  );
}
