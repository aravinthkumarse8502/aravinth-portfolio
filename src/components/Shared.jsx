import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Heading({ children }) {
  return <h2 className="whitespace-pre-line">{children}<span>.</span></h2>;
}

export function Reveal({ children }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      {children}
    </motion.div>
  );
}
